# 🦷 Clinique Dentaire Sourire — Tunis, Tunisie

> **Bienvenue !** Ce projet est un site web complet, moderne et responsive pour la **Clinique Dentaire Sourire** (située aux Berges du Lac 1 à Tunis), avec un assistant virtuel intelligent propulsé par **Google Gemini (gemini-2.5-flash)** via l'API Google AI Studio.
>
> 🚀 Déployable gratuitement sur **Netlify**.

---

## 📋 Table des Matières
1. [Présentation du Projet](#-présentation-du-projet)
2. [Structure des Fichiers](#-structure-des-fichiers)
3. [Obtenir une Clé API Google Gemini Gratuite](#-obtenir-une-clé-api-google-gemini-gratuite)
4. [Tester en Local (Guide Débutant)](#-tester-en-local-guide-débutant)
5. [Déploiement Gratuit sur Netlify](#-déploiement-gratuit-sur-netlify)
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
  - Toutes les traductions réunies dans un seul fichier : [`js/translations.js`](file:///c:/Users/USER/Chatbot_for_clinic/js/translations.js).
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
├── netlify/
│   └── functions/
│       ├── chat.js              # Backend Serverless : Appel à l'API Google Gemini
│       └── appointment.js       # Backend Serverless : Enregistrement des RDV
│
├── .env                         # Vos clés secrètes locales (JAMAIS envoyé sur GitHub)
├── .gitignore                   # Protège .env et node_modules
├── netlify.toml                 # Fichier de configuration de déploiement Netlify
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
Ouvrez le fichier [`.env`](file:///c:/Users/USER/Chatbot_for_clinic/.env) à la racine du projet et remplacez `your_key_here` par votre vraie clé :

```text
GEMINI_API_KEY=AIzaSyVotreCleIci
GEMINI_MODEL=gemini-2.5-flash
```

> 🔒 **Règle d'or :** Le fichier `.env` est listé dans [`.gitignore`](file:///c:/Users/USER/Chatbot_for_clinic/.gitignore). Il ne sera **jamais** envoyé sur GitHub ou visible par les visiteurs.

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
4. Netlify lit automatiquement votre fichier [`netlify.toml`](file:///c:/Users/USER/Chatbot_for_clinic/netlify.toml).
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
   - Éditez simplement [`js/translations.js`](file:///c:/Users/USER/Chatbot_for_clinic/js/translations.js) pour ajuster les phrases en Français, Anglais ou Arabe.
2. **Modifier les tarifs et coordonnées :**
   - Modifiez les pages HTML ([`services.html`](file:///c:/Users/USER/Chatbot_for_clinic/services.html), [`contact.html`](file:///c:/Users/USER/Chatbot_for_clinic/contact.html)).
   - Modifiez également la base de connaissances du prompt dans [`netlify/functions/chat.js`](file:///c:/Users/USER/Chatbot_for_clinic/netlify/functions/chat.js) à la section `CLINIC KNOWLEDGE BASE` pour que le bot donne les mêmes informations.
3. **Recevoir les rendez-vous par e-mail :**
   - Consultez [`netlify/functions/appointment.js`](file:///c:/Users/USER/Chatbot_for_clinic/netlify/functions/appointment.js) : des exemples commentés vous montrent comment connecter le service d'e-mail **Resend** ou **Google Sheets**.

---

## 🧪 Tests & Scénarios Validés

Pour lancer la suite de tests automatisée à tout moment :
```bash
python test_suite.py
```

Les 10 scénarios de vérification (horaires, urgence médicale SAMU 190, refus de poème/hors-sujet, langue arabe, extraction JSON de RDV, etc.) sont validés à 100%.
