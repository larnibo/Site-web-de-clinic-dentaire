# 🦷 Clinique Dentaire Sourire — Tunis, Tunisie

> **Bienvenue !** Ce projet est un site web complet, moderne et responsive pour la **Clinique Dentaire Sourire** (située aux Berges du Lac 1 à Tunis), avec un assistant virtuel intelligent propulsé par **Google Gemini (gemini-2.5-flash)** via l'API Google AI Studio.
>
> 🚀 Déployable gratuitement sur **Vercel** ou **Netlify** (même code, mêmes URLs `/api/chat` et `/api/appointment`).

---

## 📋 Table des Matières
1. [Présentation du Projet](#-présentation-du-projet)
2. [Structure des Fichiers](#-structure-des-fichiers)
3. [Obtenir une Clé API Google Gemini Gratuite](#-obtenir-une-clé-api-google-gemini-gratuite)
4. [Tester en Local (Guide Débutant)](#-tester-en-local-guide-débutant)
5. [Déploiement sur Vercel](#-déploiement-sur-vercel) · [ou sur Netlify](#-déploiement-gratuit-sur-netlify)
6. [Sécurité, Confidentialité & Données Médicales](#-sécurité-confidentialité--données-médicales)
7. [Personnaliser le Site (Tarifs, Horaires, Textes)](#-personnaliser-le-site)
8. [Tests & Scénarios Validés](#-tests--scénarios-validés)

---

## 🌟 Présentation du Projet

- **Frontend Simple & Moderne :**
  - Pur HTML5, CSS3 et JavaScript Vanilla (aucun framework, aucun outil de compilation).
  - Couleurs médicales soignées : Bleu sarcelle (`#0E9AA7`), Bleu marine (`#12263A`), Menthe (`#BFEDE7`) et Corail chaleureux (`#FF6B5E`) pour les boutons d'action.
  - 100% Mobile-first : affichage adapté sur smartphones, tablettes et ordinateurs.
- **Trilingue & Support RTL :**
  - **Français** (par défaut), **Anglais**, et **Arabe** avec bascule automatique de droite à gauche (`dir="rtl"`).
  - Toutes les traductions réunies dans un seul fichier : [`js/translations.js`](js/translations.js).
- **5 Pages Réactives :**
  1. `index.html` : Accueil (Hero, Aperçu des soins, 4 Avantages, Compteurs, Avis, CTA).
  2. `services.html` : 6 prestations détaillées avec tarifs en Dinars Tunisiens (TND).
  3. `doctors.html` : 3 chirurgiens-dentistes (Dr. Yasmine Ben Salem, Dr. Mehdi Khemir, Dr. Sonia Trabelsi).
  4. `about.html` : Histoire, mission, valeurs et équipements 3D / Laser de la clinique.
  5. `contact.html` : Prise de rendez-vous en ligne, horaires, adresse, parking gratuit et carte d'accès.
- **Chatbot Flottant Google Gemini sur Chaque Page :**
  - Bulle de discussion en bas à droite (bas à gauche en arabe).
  - 4 réponses rapides : *Prendre rendez-vous*, *Nos soins & tarifs*, *Horaires & adresse*, *Parler à un humain*.
  - Protocole d'urgence vitale : alerte immédiate vers le SAMU (190) ou les urgences si le patient mentionne un gonflement ou une difficulté respiratoire.
  - Refus poli de tout sujet hors dentisterie (poèmes, cuisine, code, etc.).
  - Détection automatique des demandes de RDV pour enregistrement direct.

---

## 📁 Structure des Fichiers

```text
Chatbot_for_clinic/
│
├── index.html                   # Accueil
├── services.html                # Services & Tarifs (TND)
├── doctors.html                 # Équipe médicale
├── about.html                   # À propos & Équipements 3D
├── contact.html                 # Formulaire de contact & RDV
│
├── css/
│   └── style.css                # Styles responsive & RTL
│
├── js/
│   ├── translations.js          # Dictionnaire trilingue (FR / EN / AR)
│   ├── main.js                  # Logique du site (langue, menu mobile, formulaires)
│   └── chatbot.js               # Widget flottant interactif
│
├── api/                         # Backend serverless (Vercel) — URLs /api/chat et /api/appointment
│   ├── chat.js                  # POST : chatbot Gemini · GET : test de la clé
│   ├── appointment.js           # Enregistrement / transmission des RDV
│   └── _lib/                    # Logique partagée Vercel + Netlify (prompt, appels Gemini, RDV)
├── netlify/
│   └── functions/               # Mêmes fonctions pour Netlify (réutilisent api/_lib)
│
├── .env.example                 # Modèle des variables (copier en .env en local, JAMAIS commiter .env)
├── .gitignore                   # Protège .env, node_modules, __pycache__
├── vercel.json / .vercelignore  # Configuration Vercel
├── netlify.toml                 # Configuration Netlify (redirige /api/* vers les fonctions)
├── package.json                 # Dépendances Node.js
├── server.py                    # Serveur local instantané (sans installation)
└── test_suite.py                # Suite de tests automatisés (10 scénarios)
```

---

## 🔑 Obtenir une Clé API Google Gemini Gratuite

Google propose un accès gratuit à l'API Gemini via **Google AI Studio** :

1. Rendez-vous sur : **[https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)**.
2. Connectez-vous avec votre compte Google.
3. Cliquez sur le bouton bleu **"Create API key"** (Créer une clé API).
4. Sélectionnez un projet Google Cloud ou laissez Google en créer un automatiquement en un clic.
5. Copiez votre clé (du type `AIzaSy...`).

---

## 💻 Tester en Local (Guide Débutant)

### Étape 1 : Configurer votre fichier `.env`
Copiez `.env.example` en `.env` (dans `Chatbot_for_clinic/`) et remplacez `your_key_here` par votre vraie clé :

```text
GEMINI_API_KEY=AIzaSyVotreCleIci
GEMINI_MODEL=gemini-2.5-flash
```

> 🔒 **Règle d'or :** Le fichier `.env` est listé dans [`.gitignore`](.gitignore). Il ne sera **jamais** envoyé sur GitHub ou visible par les visiteurs.

### Étape 2 : Lancer le projet
Vous avez deux possibilités au choix :

#### Option A : Avec le serveur local inclus (Le plus simple, en 1 seconde)
Ouvrez votre terminal dans le dossier du projet et exécutez :
```bash
python server.py
```
Puis rendez-vous sur : **`http://localhost:8888`**

#### Option B : Avec la CLI Netlify (`netlify dev`)
Si vous utilisez la CLI officielle Netlify :
```bash
netlify dev
```
La CLI lira automatiquement vos variables depuis le fichier `.env` et ouvrira le site.

---

## 🚀 Déploiement sur Vercel

1. Sur [vercel.com](https://vercel.com) : **Add New… → Project** → importez le dépôt GitHub.
2. **Root Directory : `Chatbot_for_clinic`** (important : le site et le dossier `api/` sont dans ce sous-dossier). Framework Preset : **Other**. Laissez Build/Output vides (gérés par `vercel.json`).
3. **Settings → Environment Variables** :
   - `GEMINI_API_KEY` = votre clé `AIzaSy...` (cochez Production **et** Preview)
   - `GEMINI_MODEL` (optionnel) = `gemini-2.5-flash` (si ce modèle est retiré, le code bascule tout seul sur `gemini-flash-latest`)
4. **Redéployez** (Deployments → ⋯ → Redeploy) : une variable ajoutée après un déploiement n'est prise en compte qu'au déploiement suivant.
5. **Vérifiez la clé** en ouvrant `https://VOTRE-SITE.vercel.app/api/chat` dans le navigateur :
   - `"ok": true` → la clé est valide, le chatbot répond avec Gemini ;
   - `"geminiKeyConfigured": false` → variable absente ou pas encore redéployée ;
   - `"geminiKeyValid": false` → clé refusée par Google (copiée incomplète, révoquée…).
   Ce test ne consomme aucun quota et n'affiche jamais la clé.

### 🩺 Le chatbot ne répond pas ? (checklist)

| Ce que vous voyez | Cause | Solution |
|---|---|---|
| `https://VOTRE-SITE.vercel.app/api/chat` → **404 NOT_FOUND** | Vercel sert un ancien déploiement, ou *Root Directory* ≠ `Chatbot_for_clinic` | Settings → General → Root Directory = `Chatbot_for_clinic`, puis Deployments → Redeploy le dernier commit de `main` |
| `"geminiKeyConfigured": false` | `GEMINI_API_KEY` absente | Ajoutez-la (Production + Preview) puis **Redeploy** |
| `"geminiKeyValid": false` | Clé refusée par Google | Créez une nouvelle clé sur [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey), remplacez la variable, Redeploy |
| Le bot répond « beaucoup de demandes » | Quota gratuit Gemini dépassé (HTTP 429) | Attendre quelques minutes, ou activer la facturation sur le projet Google |

> ⚠️ **Ne ré-uploadez pas d'anciens fichiers via « Add files via upload » sur GitHub** : cela écrase les correctifs (le frontend rappellerait `/.netlify/functions/...`, qui n'existe pas sur Vercel). Modifiez les fichiers directement ou faites un `git pull` avant de pousser.

### 📬 Recevoir les rendez-vous

Sans configuration, les demandes (formulaire + chatbot) n'apparaissent que dans les **logs** de la fonction. Ajoutez au moins une des options suivantes dans les variables d'environnement :
- `APPOINTMENT_WEBHOOK_URL` : URL qui reçoit un POST JSON (Google Apps Script → Google Sheets, Zapier, Make…).
- `RESEND_API_KEY` + `CLINIC_EMAIL` (+ `RESEND_FROM` avec votre domaine vérifié) : e-mail via [Resend](https://resend.com) (offre gratuite).

Si un canal est configuré mais échoue, le patient est invité à appeler la clinique au lieu de recevoir une fausse confirmation.

---

## 🚀 Déploiement Gratuit sur Netlify

### Étape 1 : Mettre votre code sur GitHub
1. Créez un dépôt sur [GitHub](https://github.com) (par exemple `clinique-dentaire-sourire`).
2. Envoyez votre code :
   ```bash
   git add .
   git commit -m "Site de la clinique avec Google Gemini"
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/clinique-dentaire-sourire.git
   git push -u origin main
   ```

### Étape 2 : Connecter le dépôt à Netlify
1. Connectez-vous sur [Netlify](https://app.netlify.com/).
2. Cliquez sur **"Add new site"** > **"Import an existing project"** > **GitHub**.
3. Choisissez votre dépôt `clinique-dentaire-sourire`.
4. Base directory : `Chatbot_for_clinic`. Netlify lit automatiquement [`netlify.toml`](netlify.toml).
5. Cliquez sur **"Deploy site"**.

### Étape 3 : Ajouter votre clé Gemini dans Netlify
1. Sur le tableau de bord Netlify de votre site, allez dans :  
   **Site configuration** > **Environment variables**.
2. Cliquez sur **"Add a variable"** et ajoutez :
   - **Key (Nom)** : `GEMINI_API_KEY` | **Value (Valeur)** : votre clé `AIzaSy...`
   - **Key (Nom)** : `GEMINI_MODEL`   | **Value (Valeur)** : `gemini-2.5-flash`
3. Cliquez sur **Save**.
4. Déclenchez une mise en ligne : onglet **Deploys** > **Trigger deploy** > **Deploy site**.
5. Votre site est en ligne en HTTPS avec un assistant Google Gemini parfaitement fonctionnel !

---

## ⚠️ Sécurité, Confidentialité & Données Médicales

> [!IMPORTANT]
> **Politique de confidentialité de la version gratuite de Google Gemini :**
> - L'offre gratuite de l'API Google Gemini comporte des limites de débit (*rate limits* d'environ 15 requêtes/minute).
> - Selon les conditions de service de Google pour l'accès gratuit (Free Tier), les échanges peuvent être anonymisés et examinés par des réviseurs humains afin d'améliorer les modèles d'intelligence artificielle de Google.
> - **Règle absolue :** N'entrez jamais de données médicales sensibles, de dossiers médicaux ou de numéros d'assurance confidentiels dans le chat. Le chatbot est conçu uniquement pour l'orientation générale, les informations pratiques et la prise de contact.

---

## ✏️ Personnaliser le Site

1. **Modifier les textes et les traductions :**
   - Éditez simplement [`js/translations.js`](js/translations.js) pour ajuster les phrases en Français, Anglais ou Arabe.
2. **Modifier les tarifs et coordonnées :**
   - Modifiez les pages HTML ([`services.html`](services.html), [`contact.html`](contact.html)).
   - Modifiez également la base de connaissances du prompt dans [`api/_lib/chat-core.js`](api/_lib/chat-core.js) à la section `CLINIC KNOWLEDGE BASE` pour que le bot donne les mêmes informations (Vercel et Netlify utilisent ce même fichier).
3. **Recevoir les rendez-vous :** voir [Recevoir les rendez-vous](#-recevoir-les-rendez-vous) (webhook Google Sheets / Zapier ou e-mail Resend, sans aucune dépendance à installer).

---

## 🧪 Tests & Scénarios Validés

Pour lancer les tests à tout moment (aucune clé nécessaire) :
```bash
python test_suite.py   # scénarios du mode local (horaires, urgence, hors-sujet, arabe, RDV JSON)
node test-chatbot.js   # fonctions Vercel + Netlify (Gemini simulé : modèle retiré, quota 429, clé invalide, RDV…)
```

Les 10 scénarios de vérification (horaires, urgence médicale SAMU 190, refus de poème/hors-sujet, langue arabe, extraction JSON de RDV, etc.) sont validés à 100%.
