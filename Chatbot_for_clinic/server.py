#!/usr/bin/env python3
"""
Clinique Dentaire Sourire - Local Development Server
Simulates Netlify Dev environment locally for testing:
1. Serves static files (HTML, CSS, JS)
2. Handles /.netlify/functions/chat (calls Google Gemini REST API or runs smart local mock)
3. Handles /.netlify/functions/appointment (logs booking and returns success)
"""

import http.server
import socketserver
import json
import os
import sys
import urllib.request
import urllib.error
import urllib.parse
import re
from datetime import datetime

# Ensure UTF-8 output on Windows consoles
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

PORT = 8888
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

# Auto-load variables from .env file if it exists
def load_env_file():
    env_path = os.path.join(DIRECTORY, '.env')
    if os.path.exists(env_path):
        with open(env_path, 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, val = line.split('=', 1)
                    key = key.strip()
                    val = val.strip().strip('"').strip("'")
                    if key and not os.environ.get(key):
                        os.environ[key] = val

load_env_file()

class NetlifyDevHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        try:
            content_length = int(self.headers.get('Content-Length') or 0)
        except ValueError:
            content_length = 0
        raw_body = self.rfile.read(content_length).decode('utf-8', errors='replace') if content_length > 0 else ''

        try:
            body = json.loads(raw_body) if raw_body else {}
        except Exception:
            self.send_json_response(400, {"error": "Invalid JSON payload."})
            return

        # 1. Netlify Function: /netlify/functions/chat or /.netlify/functions/chat
        if self.path.endswith('/chat'):
            self.handle_chat_function(body)
            return

        # 2. Netlify Function: /netlify/functions/appointment or /.netlify/functions/appointment
        if self.path.endswith('/appointment'):
            self.handle_appointment_function(body)
            return

        # Default 404 for unknown endpoints
        self.send_response(404)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps({"error": "Endpoint not found"}).encode('utf-8'))

    def handle_chat_function(self, body):
        messages = body.get('messages', [])
        language = body.get('language', 'fr')
        api_key = os.environ.get('GEMINI_API_KEY')
        model = os.environ.get('GEMINI_MODEL', 'gemini-2.5-flash')

        # If real Gemini API key is present, forward to Gemini REST API
        if api_key and api_key != 'your_key_here':
            try:
                system_instruction = read_server_system_prompt()

                # Format messages for Gemini REST API: { role: "user" | "model", parts: [{ text }] }
                contents = []
                recent_messages = messages[-10:] if messages else []

                for m in recent_messages:
                    raw_text = m.get('text') or m.get('content') or ''
                    text = str(raw_text).strip()[:500]
                    if not text:
                        continue
                    role = 'model' if (m.get('role') in ['model', 'assistant'] or m.get('sender') == 'bot') else 'user'
                    if not contents and role == 'model':
                        continue
                    if contents and contents[-1]['role'] == role:
                        contents[-1]['parts'][0]['text'] += f"\n{text}"
                    else:
                        contents.append({'role': role, 'parts': [{'text': text}]})

                if contents:
                    gemini_payload = {
                        "systemInstruction": {
                            "parts": [{"text": system_instruction}]
                        },
                        "contents": contents,
                        "generationConfig": {
                            "temperature": 0.3,
                            "maxOutputTokens": 1500
                        }
                    }

                    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{urllib.parse.quote(model)}:generateContent"
                    req = urllib.request.Request(
                        endpoint,
                        data=json.dumps(gemini_payload).encode('utf-8'),
                        headers={
                            "Content-Type": "application/json",
                            "x-goog-api-key": api_key
                        }
                    )
                    with urllib.request.urlopen(req, timeout=25) as resp:
                        resp_data = json.loads(resp.read().decode('utf-8'))
                        parts = resp_data.get('candidates', [{}])[0].get('content', {}).get('parts', [])
                        reply_part = next((p for p in parts if isinstance(p.get('text'), str) and not p.get('thought')), parts[0] if parts else {})
                        reply = reply_part.get('text', '')
                        if reply:
                            self.send_json_response(200, {"reply": reply})
                            return
            except urllib.error.HTTPError as e:
                err_body = e.read().decode('utf-8', errors='replace')
                print(f"[Error calling Gemini REST API]: HTTP {e.code} - {err_body}")
            except Exception as e:
                print(f"[Error calling Gemini REST API]: {e}")
                # Fallback to local intelligent assistant logic below

        # Local intelligent assistant logic (strictly following system prompt rules)
        latest_user_text = ''
        if messages:
            last = messages[-1]
            latest_user_text = last.get('text') or last.get('content') or ''

        reply = generate_smart_reply(latest_user_text, messages, language)
        self.send_json_response(200, {"reply": reply})

    def handle_appointment_function(self, body):
        print("\n" + "="*50)
        print("📌 [APPOINTMENT RECEIVED VIA LOCAL DEV SERVER]")
        print(f"- Nom & Prénom : {body.get('fullName')}")
        print(f"- Téléphone    : {body.get('phone')}")
        print(f"- Email        : {body.get('email', 'Non renseigné')}")
        print(f"- Soin         : {body.get('service')}")
        print(f"- Date / Heure : {body.get('dateTime')}")
        print(f"- Message      : {body.get('message', '')}")
        print(f"- Source       : {body.get('source', 'website')}")
        print(f"- Horodatage   : {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print("="*50 + "\n")

        self.send_json_response(200, {
            "success": True,
            "message": "Demande de rendez-vous enregistrée avec succès.",
            "bookingId": f"RDV-{int(datetime.now().timestamp())}"
        })

    def send_json_response(self, code, data):
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(data, ensure_ascii=False).encode('utf-8'))


def read_server_system_prompt():
    chat_js_path = os.path.join(DIRECTORY, 'netlify', 'functions', 'chat.js')
    if os.path.exists(chat_js_path):
        with open(chat_js_path, 'r', encoding='utf-8') as f:
            content = f.read()
            match = re.search(r'const SYSTEM_INSTRUCTION = `([\s\S]*?)`;', content)
            if match:
                return match.group(1).strip()
    return "You are the receptionist of Clinique Dentaire Sourire in Tunis."


def generate_smart_reply(text, history, language):
    """
    Simulates the strict rules of the system prompt for local testing:
    - Emergency detection
    - Off-topic declination
    - Language matching (French, English, Arabic)
    - Price / doctor / opening inquiries
    - Structured appointment flow with JSON output
    """
    text_lower = text.lower()

    # 1. EMERGENCY RULE CHECK
    emergency_keywords = [
        'gonflé', 'gonflement', 'respirer', 'avaler', 'étouffer', 'saignement', 'traumatisme', 'choc',
        'swelling', 'swollen', 'breathe', 'breathing', 'swallow', 'bleeding', 'severe pain',
        'انتفاخ', 'ورم', 'تنفس', 'بلع', 'نزيف', 'حاد', 'وجع شديد'
    ]
    if any(k in text_lower for k in emergency_keywords) and any(w in text_lower for w in ['douleur', 'mal', 'dent', 'pain', 'tooth', 'face', 'joue', 'وجع', 'سنة', 'ضرسي', 'فمي']):
        if language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text):
            return "⚠️ تنبيه طبي عاجل: إذا كنت تعاني من انتفاخ بالوجه أو صعوبة في التنفس أو البلع أو نزيف حاد، فهذه حالة طارئة تستوجب التدخل الفوري! يرجى الاتصال بالإسعاف الوطني (190) فوراً أو التوجه لأقرب قسم استعجالي بالمستشفى، أو الاتصال بخط الطوارئ الخاص بعيادتنا على الرقم: 456 123 98 216+."
        elif language == 'en':
            return "⚠️ URGENT MEDICAL ALERT: Severe pain with facial swelling or breathing/swallowing difficulties requires immediate emergency attention! Please call the emergency medical services (SAMU 190 in Tunisia) or go immediately to the nearest hospital emergency department. You can also reach our clinic emergency line directly at +216 98 123 456."
        else:
            return "⚠️ ALERTE URGENCE MÉDICALE : Si vous présentez un gonflement du visage, des difficultés à respirer ou avaler, ou un saignement important, il s'agit d'une urgence immédiate ! Veuillez appeler sans attendre le SAMU au 190 ou vous rendre aux urgences hospitalières les plus proches, ou contacter notre ligne d'urgence au +216 98 123 456."

    # 2. OFF-TOPIC RULE CHECK
    off_topic_keywords = ['recette', 'couscous', 'python', 'code', 'politique', 'meteo', 'weather', 'recipe', 'cooking', 'poem', 'poème', 'poeme', 'cat', 'cats', 'chat', 'chats', 'برمجة', 'كسكسي', 'طبخ', 'طقس', 'شعر', 'قطط']
    if any(k in text_lower for k in off_topic_keywords):
        if language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text):
            return "أعتذر منك، بصفتي المساعد الذكي لعيادة الابتسامة لطب الأسنان بتونس، أركز حصرياً على الإجابة عن كل ما يخص صحة الأسنان وخدمات ومواعيد العيادة. كيف يمكنني مساعدتك فيما يخص ابتسامتك وصحة فمك؟"
        elif language == 'en':
            return "I apologize, but as the virtual receptionist of Clinique Dentaire Sourire, I am dedicated exclusively to dental care and our clinic services in Tunis. How can I assist you today regarding your dental health or an appointment?"
        else:
            return "Désolé, en tant qu'assistant de la Clinique Dentaire Sourire, je suis dédié exclusivement aux soins dentaires et aux services de notre clinique à Tunis. Comment puis-je vous renseigner sur votre santé bucco-dentaire ou votre prochain rendez-vous ?"

    # 3. APPOINTMENT FLOW: check if user provided booking details
    has_name = bool(re.search(r'(m\'appelle|nom|je suis|name is|اسمي|معاك)\s+([A-Za-z\u0600-\u06FF\s]+)', text, re.IGNORECASE))
    has_phone = bool(re.search(r'(\+?216)?\s?[2459]\d[\s\d]{6,}', text))

    if has_name and has_phone:
        name_match = re.search(r'(?:m\'appelle|nom|je suis|name is|اسمي|معاك)\s+([A-Za-z\u0600-\u06FF\s]+?)(?:,|\.|\s+tél|\s+et|\s+je|$)', text, re.IGNORECASE)
        name_val = name_match.group(1).strip() if name_match else "Patient"
        phone_match = re.search(r'(\+?216)?\s?[2459]\d[\s\d]{6,}', text)
        phone_val = phone_match.group(0).strip() if phone_match else "+216 98 000 000"

        if language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text):
            reply_text = f"شكراً جزيلاً سي {name_val}، تم تسجيل تفاصيل موعدك بنجاح. سيتصل بك فريق الاستقبال هاتفياً على الرقم {phone_val} لتأكيد التوقيت الدقيق."
        elif language == 'en':
            reply_text = f"Thank you {name_val}! Your appointment request has been recorded. Our reception desk will call you at {phone_val} to finalize the exact slot."
        else:
            reply_text = f"Merci beaucoup M./Mme {name_val} ! Vos coordonnées ont bien été enregistrées. Notre secrétariat vous appellera au {phone_val} pour confirmer l'horaire précis de votre visite."

        json_block = f"""\n```json
{{
  "appointment_booking": {{
    "fullName": "{name_val}",
    "phone": "{phone_val}",
    "dateTime": "Ce vendredi 14h",
    "service": "Consultation / Détartrage"
  }}
}}
```"""
        return reply_text + json_block

    # 4. PRICING INQUIRIES
    if any(w in text_lower for w in ['tarif', 'prix', 'cout', 'combien', 'price', 'cost', 'whitening', 'سوم', 'سعر', 'قداش', 'تكلفة']):
        is_ar = (language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text))
        is_en = (language == 'en')

        if 'blanchiment' in text_lower or 'whitening' in text_lower or 'تبييض' in text_lower:
            if is_ar:
                return "جلسة تبييض الأسنان الاحترافي بالعيادة باستخدام أحدث أجهزة الضوء الطبي (LED) تبدأ من 350 دينار تونسي، في جلسة آمنة تدوم قرابة 60 دقيقة."
            if is_en:
                return "Our professional in-office LED teeth whitening is offered starting from 350 TND for a safe, 60-minute session giving up to 6 shades brighter."
            return "Notre blanchiment dentaire professionnel au fauteuil par lampe LED médicale est proposé à partir de 350 TND pour une séance complète en toute sécurité."

        if 'ortho' in text_lower or 'aligneur' in text_lower or 'braces' in text_lower or 'تقويم' in text_lower:
            if is_ar:
                return "بالنسبة لتقويم الأسنان (أقواس تجميلية أو مصففات شفافة غير مرئية)، تبدأ الأسعار من 1800 دينار تونسي مع إمكانية الدفع بالتقسيط المريح على دفعات شهرية طوال فترة العلاج."
            if is_en:
                return "Orthodontic treatments (ceramic braces or clear aligners) start from 1,800 TND, with flexible monthly installment plans available."
            return "Pour l'orthodontie (bagues esthétiques ou aligneurs invisibles), les traitements débutent à partir de 1 800 TND avec des facilités de paiement échelonnées tout au long du traitement."

        if 'implant' in text_lower or 'زراعة' in text_lower:
            if is_ar:
                return "زراعة الأسنان بزرعات التيتانيوم عالية الجودة مع التيجان الخزفية تبدأ من 1200 دينار تونسي للسن الواحدة مع فحص ثلاثي الأبعاد مسبق."
            if is_en:
                return "Dental implants using biocompatible titanium and zirconia crowns start from 1,200 TND, preceded by a digital 3D check-up."
            return "Nos implants dentaires en titane haute qualité avec couronne céramique débutent à partir de 1 200 TND. Un bilan radio 3D préalable est réalisé à la clinique."

        if is_ar:
            return "أسعارنا التقديرية: الفحص والاستشارة 50 د.ت، تنظيف الأسنان 80 د.ت، التبييض 350 د.ت، التقويم من 1800 د.ت، والزراعة من 1200 د.ت. جميع التقديرات واضحة وشفافة."
        if is_en:
            return "Our indicative prices: Check-up & Consultation 50 TND, Ultrasonic scaling from 80 TND, LED whitening from 350 TND, Orthodontics from 1,800 TND, Implants from 1,200 TND."
        return "Nos tarifs indicatifs : Consultation & bilan 50 TND, Détartrage & polissage dès 80 TND, Blanchiment LED dès 350 TND, Orthodontie dès 1 800 TND, Implants dès 1 200 TND. Tous les devis sont clairs et détaillés."

    # 5. OPENING HOURS, ADDRESS & PARKING
    if any(w in text_lower for w in ['horaire', 'ouvert', 'adresse', 'localisation', 'où', 'hours', 'address', 'open', 'opening', 'عنوان', 'أوقات', 'وين', 'ساعات', 'parking', 'garer', 'stationner', 'سيارة']):
        is_ar = (language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text))
        is_en = (language == 'en')
        if is_ar:
            return "عيادتنا تقع في نهج بحيرة كونستانس، عمارة الابتسامة، بضفاف البحيرة 1 بتونس. أوقات العمل: من الإثنين إلى الجمعة 08:00 - 18:00 والسبت 08:00 - 13:00. الأحد مغلق. يوجد موقف سيارات خاص ومجاني لمرضى العيادة."
        if is_en:
            return "Our clinic is open Monday to Friday from 08:00 to 18:00, and Saturday from 08:00 to 13:00 (Closed on Sundays). We are located at Rue du Lac Constance, Les Berges du Lac 1 in Tunis, with free private parking directly in front."
        return "Nous sommes situés Rue du Lac Constance, Immeuble Sourire, aux Berges du Lac 1 à Tunis. Horaires : Lundi au Vendredi de 08h00 à 18h00, Samedi de 08h00 à 13h00 (Fermé le dimanche). Un parking privé et gratuit est réservé à nos patients juste devant la clinique."

    # 6. DOCTORS & SPECIALTIES
    if any(w in text_lower for w in ['docteur', 'médecin', 'praticien', 'equipe', 'dr', 'doctor', 'team', 'dentist', 'طبيب', 'دكتور', 'فريق']):
        is_ar = (language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text))
        is_en = (language == 'en')
        if is_ar:
            return "يضم فريقنا الطبي 3 أخصائيين: د. ياسمين بن سالم (جراحة وزراعة الأسنان، أكثر من 15 سنة خبرة)، د. مهدي خميّر (تقويم وتجميل الأسنان والمصففات الشفافة)، ود. سنية الطرابلسي (طب أسنان الأطفال والوقاية)."
        if is_en:
            return "Our medical team brings together 3 specialists: Dr. Yasmine Ben Salem (Implantology & Surgery, 15+ years experience), Dr. Mehdi Khemir (Orthodontics & Clear Aligners), and Dr. Sonia Trabelsi (Pediatric Dentistry & Prevention)."
        return "Notre équipe réunit 3 spécialistes : Dr. Yasmine Ben Salem (Chirurgie & Implants, 15+ ans d'expérience), Dr. Mehdi Khemir (Orthodontie & Aligneurs invisibles), et Dr. Sonia Trabelsi (Soins dentaires pour enfants & prévention)."

    # 7. INSURANCE & CNAM
    if any(w in text_lower for w in ['cnam', 'assurance', 'mutuelle', 'remboursement', 'insurance', 'star', 'maghrebia', 'comar', 'تأمين', 'كنام']):
        is_ar = (language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text))
        is_en = (language == 'en')
        if is_ar:
            return "نعم! عيادتنا متعاقدة مع الصندوق الوطني للتأمين على المرض (CNAM) وتقبل بطاقات التأمين الخاص التونسية (STAR وMaghrebia وCOMAR وGAT وCarte وLloyd) مع تعبئة بطاقات العلاج مباشرة بالعيادة."
        if is_en:
            return "Yes! We have official CNAM conventions and accept private health insurances (STAR, Maghrebia, COMAR, GAT, Carte, Lloyd). Care forms are completed on site."
        return "Oui ! Nous sommes conventionnés avec la CNAM (remboursement selon le barème officiel) et nous acceptons les assurances privées tunisiennes (STAR, Maghrebia, COMAR, GAT, Carte, Lloyd). Les bulletins de soins sont remplis sur place."

    # 8. DEFAULT GREETING / INQUIRY
    if language == 'ar' or any('\u0600' <= c <= '\u06FF' for c in text):
        return "أهلاً بك في عيادة الابتسامة لطب الأسنان بضفاف البحيرة بتونس! نحن في خدمتك لتقديم أفضل العلاجات: تبييض الأسنان، التقويم، الزراعة، وطب أسنان الأطفال. كيف يمكنني مساعدتك اليوم؟"
    elif language == 'en':
        return "Welcome to Sourire Dental Clinic in Les Berges du Lac, Tunis! We are here to provide top-quality dental care: teeth whitening, implants, orthodontics, and children's dentistry. How may I assist you today?"
    else:
        return "Bienvenue à la Clinique Dentaire Sourire aux Berges du Lac à Tunis ! Nous proposons des soins complets : détartrage, blanchiment LED, implants, orthodontie et soins enfants. En quoi puis-je vous être utile aujourd'hui ?"


if __name__ == '__main__':
    print("=" * 60)
    print("🚀 CLINIQUE DENTAIRE SOURIRE - SERVEUR LOCAL DE TEST (GOOGLE GEMINI)")
    print(f"👉 Site accessible à : http://localhost:{PORT}")
    print("=" * 60)
    print("Endpoints actifs :")
    print(f"- http://localhost:{PORT}/index.html (Accueil)")
    print(f"- http://localhost:{PORT}/services.html (Services)")
    print(f"- http://localhost:{PORT}/doctors.html (Praticiens)")
    print(f"- http://localhost:{PORT}/about.html (À Propos)")
    print(f"- http://localhost:{PORT}/contact.html (Contact & RDV)")
    print(f"- http://localhost:{PORT}/.netlify/functions/chat (Google Gemini AI)")
    print(f"- http://localhost:{PORT}/.netlify/functions/appointment (Prise de RDV)")
    print("=" * 60)
    
    class ReusableTCPServer(socketserver.TCPServer):
        allow_reuse_address = True

    with ReusableTCPServer(("", PORT), NetlifyDevHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServeur arrêté proprement.")
