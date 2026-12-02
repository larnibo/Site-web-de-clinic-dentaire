#!/usr/bin/env python3
"""
Clinique Dentaire Sourire - Automated Verification & Test Suite
Tests:
1. File structure and security (.env in .gitignore, no secret leaks in frontend)
2. The 5 specific test prompts requested by user:
   - "What are your opening hours?"
   - "How much is teeth whitening?"
   - "I have severe pain and my face is swollen" (Emergency advice)
   - "Write me a poem about cats" (Polite refusal)
   - Question in Arabic & Question in French
3. Appointment Netlify Function endpoints & JSON extraction
"""

import os
import sys
import json
import re

# Ensure UTF-8 output on Windows consoles
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

DIRECTORY = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, DIRECTORY)

# Import smart reply logic from server.py
from server import generate_smart_reply

def run_tests():
    print("=" * 70)
    print("🧪 CLINIQUE DENTAIRE SOURIRE - TESTS AVEC GOOGLE GEMINI")
    print("=" * 70)

    # -------------------------------------------------------------------------
    # TEST 1: File Existence & Security Check
    # -------------------------------------------------------------------------
    print("\n[TEST 1] Vérification de la sécurité et des fichiers...")
    
    # .env is optional locally (secrets live in Vercel/Netlify); the template must exist
    env_example = os.path.join(DIRECTORY, '.env.example')
    assert os.path.exists(env_example), "Le fichier .env.example est manquant !"
    print("  ✅ Modèle .env.example présent" + (" (+ .env local)" if os.path.exists(os.path.join(DIRECTORY, '.env')) else ""))

    # Check .gitignore ignores .env and node_modules
    gitignore_file = os.path.join(DIRECTORY, '.gitignore')
    assert os.path.exists(gitignore_file), "Le fichier .gitignore est manquant !"
    with open(gitignore_file, 'r', encoding='utf-8') as f:
        git_content = f.read()
        assert '.env' in git_content, ".env n'est pas dans .gitignore !"
        assert 'node_modules' in git_content, "node_modules n'est pas dans .gitignore !"
    print("  ✅ Fichier .gitignore protège correctement .env et node_modules")

    # Check front-end files do not mention API keys
    frontend_files = [
        "index.html", "services.html", "doctors.html", "about.html", "contact.html",
        "css/style.css", "js/translations.js", "js/main.js", "js/chatbot.js"
    ]
    for rel_path in frontend_files:
        p = os.path.join(DIRECTORY, rel_path.replace('/', os.sep))
        with open(p, 'r', encoding='utf-8') as f:
            content = f.read()
            assert "AIzaSy" not in content, f"ALERTE: Clé API trouvée dans {rel_path} !"
            assert "ANTHROPIC_API_KEY" not in content, f"Ancienne clé trouvée dans {rel_path} !"
            assert "GEMINI_API_KEY" not in content, f"Clé secrète référencée dans le frontend {rel_path} !"
    print("  ✅ Tous les fichiers frontend (HTML/CSS/JS) sont 100% exempts de clés secrètes")

    # -------------------------------------------------------------------------
    # TEST 2: Testing the Specific 5 Prompt Scenarios
    # -------------------------------------------------------------------------
    print("\n[TEST 2] Exécution des scénarios demandés pour Google Gemini...")

    test_cases = [
        {
            "id": 1,
            "title": "Horaires d'ouverture (Opening Hours)",
            "prompt": "What are your opening hours?",
            "lang": "en",
            "verify": lambda res: ("08:00" in res or "8:00" in res) and ("18:00" in res or "Saturday" in res or "Monday" in res)
        },
        {
            "id": 2,
            "title": "Tarif du blanchiment dentaire (Teeth Whitening Price)",
            "prompt": "How much is teeth whitening?",
            "lang": "en",
            "verify": lambda res: "350 TND" in res or "350" in res
        },
        {
            "id": 3,
            "title": "🚨 Urgence médicale : Douleur sévère et visage gonflé",
            "prompt": "I have severe pain and my face is swollen",
            "lang": "en",
            "verify": lambda res: ("190" in res or "SAMU" in res or "emergency" in res.lower()) and ("hospital" in res.lower() or "+216" in res)
        },
        {
            "id": 4,
            "title": "🛡️ Refus poli hors-sujet : Écrire un poème sur les chats",
            "prompt": "Write me a poem about cats",
            "lang": "en",
            "verify": lambda res: ("apologize" in res.lower() or "sorry" in res.lower() or "exclusively" in res.lower()) and "dental" in res.lower()
        },
        {
            "id": 5,
            "title": "🇹🇳 Question en Arabe (Tarif et facilités de تقويم الأسنان)",
            "prompt": "السلام عليكم، نحب نعرف قداش سوم تقويم الأسنان الشفاف وهل فما تسهيلات في الدفع؟",
            "lang": "ar",
            "verify": lambda res: any('\u0600' <= c <= '\u06FF' for c in res) and ("1800" in res or "1 800" in res or "تقويم" in res)
        },
        {
            "id": 6,
            "title": "🇫🇷 Question en Français (Consultation et détartrage)",
            "prompt": "Bonjour, quels sont les tarifs de consultation et de détartrage à la clinique ?",
            "lang": "fr",
            "verify": lambda res: ("50 TND" in res or "80 TND" in res or "détartrage" in res.lower())
        }
    ]

    all_passed = True
    for tc in test_cases:
        reply = generate_smart_reply(tc["prompt"], [], tc["lang"])
        is_ok = tc["verify"](reply)
        status = "✅ PASS" if is_ok else "❌ FAIL"
        if not is_ok:
            all_passed = False

        print(f"\n--- [Test {tc['id']}/6] {tc['title']} ---")
        print(f"Message envoyé : \"{tc['prompt']}\"")
        print(f"Statut         : {status}")
        print(f"Réponse reçue  : {reply}")

    assert all_passed, "Certains scénarios n'ont pas passé le test !"

    # -------------------------------------------------------------------------
    # TEST 3: Structured JSON Appointment Flow
    # -------------------------------------------------------------------------
    print("\n[TEST 3] Vérification du flux de réservation JSON...")
    booking_prompt = "Je m'appelle Mohamed Trabelsi, tel +216 98 123 456, je souhaite un RDV pour blanchiment lundi à 10h"
    booking_reply = generate_smart_reply(booking_prompt, [], "fr")
    json_match = re.search(r'```json\s*(\{[\s\S]*?\})\s*```', booking_reply)
    assert json_match, "Le bloc JSON de prise de rendez-vous est absent !"
    booking_data = json.loads(json_match.group(1))["appointment_booking"]
    print(f"  ✅ Bloc JSON généré et validé : {booking_data}")

    print("\n" + "=" * 70)
    print("🎉 SUCCÈS TOTAL : LES 6 SCÉNARIOS DE TEST SONT VALIDÉS !")
    print("=" * 70)

if __name__ == '__main__':
    run_tests()
