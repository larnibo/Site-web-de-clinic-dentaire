/**
 * Clinique Dentaire Sourire - Translations Dictionary
 * Languages: French (fr - default), English (en), Arabic (ar)
 * 
 * Each key maps to an object containing text for fr, en, and ar.
 * Elements with data-i18n="KEY" will have their text replaced automatically.
 * Elements with data-i18n-placeholder="KEY" will have their placeholder replaced.
 */

const translations = {
  // Navigation & Global
  "nav.brand": {
    fr: "Clinique Dentaire Sourire",
    en: "Sourire Dental Clinic",
    ar: "عيادة الابتسامة لطب الأسنان"
  },
  "nav.tagline": {
    fr: "Tunis, Tunisie",
    en: "Tunis, Tunisia",
    ar: "تونس العاصمة"
  },
  "nav.home": {
    fr: "Accueil",
    en: "Home",
    ar: "الرئيسية"
  },
  "nav.services": {
    fr: "Services",
    en: "Services",
    ar: "خدماتنا"
  },
  "nav.doctors": {
    fr: "Praticiens",
    en: "Doctors",
    ar: "أطباؤنا"
  },
  "nav.about": {
    fr: "À Propos",
    en: "About Us",
    ar: "عن العيادة"
  },
  "nav.contact": {
    fr: "Contact & RDV",
    en: "Contact & Booking",
    ar: "الاتصال والمواعيد"
  },
  "nav.book_now": {
    fr: "Prendre RDV",
    en: "Book Appointment",
    ar: "حجز موعد"
  },

  // Home: Hero Section
  "hero.badge": {
    fr: "Excellence dentaire à Tunis",
    en: "Dental Excellence in Tunis",
    ar: "التميز في طب الأسنان بتونس"
  },
  "hero.title": {
    fr: "Votre sourire mérite l'expertise et la douceur",
    en: "Your Smile Deserves Expert and Gentle Care",
    ar: "ابتسامتك تستحق أحدث رعاية بأقصى درجات اللطف"
  },
  "hero.subtitle": {
    fr: "Clinique moderne située aux Berges du Lac, dédiée aux soins dentaires complets pour toute la famille. Technologies de pointe, confort absolu et équipe bienveillante.",
    en: "Modern clinic located in Les Berges du Lac, dedicated to comprehensive dental care for the entire family. Cutting-edge technology, absolute comfort, and caring specialists.",
    ar: "عيادة حديثة بضفاف البحيرة بتونس، متخصصة في العناية الشاملة بصحة وجمال أسنان جميع أفراد العائلة بأحدث التقنيات وأفضل راحة."
  },
  "hero.cta_appointment": {
    fr: "Prendre un rendez-vous",
    en: "Book an Appointment",
    ar: "حجز موعد الآن"
  },
  "hero.cta_services": {
    fr: "Découvrir nos soins",
    en: "Explore Our Services",
    ar: "اكتشف خدماتنا"
  },
  "hero.stat_patients": {
    fr: "+5 000 Sourires",
    en: "+5,000 Smiles",
    ar: "+5000 ابتسامة"
  },
  "hero.stat_patients_label": {
    fr: "Patients soignés avec succès",
    en: "Patients treated with care",
    ar: "مريض تم علاجهم بنجاح"
  },
  "hero.stat_exp": {
    fr: "15+ Ans",
    en: "15+ Years",
    ar: "+15 سنة"
  },
  "hero.stat_exp_label": {
    fr: "D'expérience clinique",
    en: "Of clinical experience",
    ar: "من الخبرة السريرية"
  },
  "hero.stat_tech": {
    fr: "3D & Laser",
    en: "3D & Laser",
    ar: "3D وليزر"
  },
  "hero.stat_tech_label": {
    fr: "Équipements dernière génération",
    en: "Next-generation equipment",
    ar: "أحدث التجهيزات الطبية"
  },
  "hero.location_title": {
    fr: "Les Berges du Lac 1, Tunis",
    en: "Les Berges du Lac 1, Tunis",
    ar: "ضفاف البحيرة 1، تونس"
  },
  "hero.location_sub": {
    fr: "Parking privé & Accès facile",
    en: "Free private parking & Easy access",
    ar: "موقف سيارات مجاني وسهولة الوصول"
  },

  // Home: Why Choose Us
  "why.badge": {
    fr: "Nos Engagements",
    en: "Our Commitments",
    ar: "التزاماتنا"
  },
  "why.title": {
    fr: "Pourquoi choisir Clinique Sourire ?",
    en: "Why Choose Sourire Clinic?",
    ar: "لماذا تختار عيادة الابتسامة؟"
  },
  "why.subtitle": {
    fr: "Une approche centrée sur l'humain, la précision clinique et une hygiène irréprochable.",
    en: "A patient-centered approach combining clinical precision, pain-free treatments, and utmost hygiene.",
    ar: "نهج يركز على راحة المريض والدقة الطبية الفائقة مع أعلى معايير التعقيم."
  },
  "why.b1_title": {
    fr: "Soins 100% sans douleur",
    en: "100% Pain-Free Care",
    ar: "عناية دون أي ألم"
  },
  "why.b1_desc": {
    fr: "Protocoles d'anesthésie douce et technologie laser pour des interventions sereines et sans stress.",
    en: "Gentle anesthesia protocols and laser technology for a completely calm, stress-free experience.",
    ar: "تقنيات تخدير متطورة وليزر حديث لعلاج مريح وهادئ بدون أي توتر أو خوف."
  },
  "why.b2_title": {
    fr: "Technologies numériques de pointe",
    en: "Cutting-Edge Digital Tech",
    ar: "أحدث التقنيات الرقمية"
  },
  "why.b2_desc": {
    fr: "Empreinte optique 3D sans pâte, radiographie panoramique HD et conception assistée par ordinateur.",
    en: "Digital 3D optical impressions without messy paste, HD panoramic X-rays, and CAD/CAM prosthetics.",
    ar: "أخذ القياسات بالماسح الضوئي الرقمي ثلاثي الأبعاد وأشعة بانورامية عالية الدقة."
  },
  "why.b3_title": {
    fr: "Hygiène et stérilisation certifiées",
    en: "Certified Hygiene & Sterilization",
    ar: "تعقيم ونظافة وفق أعلى المعايير"
  },
  "why.b3_desc": {
    fr: "Stérilisation hospitalière autoclave Classe B et traçabilité rigoureuse de chaque instrument.",
    en: "Class B autoclave hospital sterilization with rigorous traceability for every single instrument.",
    ar: "تعقيم فندقي وطبي متقدم (Autoclave Classe B) وتتبع دقيق لسلامة كل أداة."
  },
  "why.b4_title": {
    fr: "Accompagnement personnalisé & CNAM",
    en: "Personalized Support & Insurance",
    ar: "متابعة مخصصة وتغطية التأمين"
  },
  "why.b4_desc": {
    fr: "Prise en charge CNAM et conventions avec assurances privées. Devis clair et facilités de paiement.",
    en: "CNAM coverage and partnerships with private health insurances. Clear quotes and payment plans.",
    ar: "اتفاقيات مع الصندوق الوطني للتأمين على المرض (CNAM) والتأمينات الخاصة وتسهيلات بالدفع."
  },

  // Home: Services Preview
  "services.badge": {
    fr: "Nos Soins",
    en: "Our Care",
    ar: "رعايتنا"
  },
  "services.preview_title": {
    fr: "Nos Soins & Spécialités",
    en: "Our Care & Specialties",
    ar: "خدماتنا وتخصصاتنا"
  },
  "services.emergency_btn": {
    fr: "Urgence RDV",
    en: "Emergency Booking",
    ar: "موعد طارئ"
  },
  "services.preview_subtitle": {
    fr: "De la prévention quotidienne aux reconstructions esthétiques et implantaires complexes.",
    en: "From routine prevention to advanced aesthetic and implant reconstructions.",
    ar: "من الفحوصات الدورية الوقائية إلى زراعة وتجميل الأسنان المتقدم."
  },
  "services.view_all": {
    fr: "Voir tous nos services et tarifs",
    en: "View all services and pricing",
    ar: "عرض جميع الخدمات والأسعار"
  },
  "services.from": {
    fr: "À partir de",
    en: "Starting from",
    ar: "ابتداءً من"
  },
  "services.currency": {
    fr: "TND",
    en: "TND",
    ar: "د.ت"
  },

  // Services Cards
  "service.general.title": {
    fr: "Dentisterie Générale & Détartrage",
    en: "General Dentistry & Cleaning",
    ar: "طب الأسنان العام والتنظيف"
  },
  "service.general.desc": {
    fr: "Bilan complet, détartrage ultrasonique, traitement des caries et soins des gencives pour une bouche saine.",
    en: "Comprehensive check-up, ultrasonic scaling, cavity treatment, and gum care for optimal oral health.",
    ar: "فحص شامل وتنظيف الجير بالموجات فوق الصوتية وعلاج التسوس واللثة."
  },
  "service.whitening.title": {
    fr: "Blanchiment Dentaire Professionnel",
    en: "Professional Teeth Whitening",
    ar: "تبييض الأسنان الاحترافي"
  },
  "service.whitening.desc": {
    fr: "Éclaircissement au fauteuil avec lampe LED médicale. Gagnez jusqu'à 6 teintes en une seule séance sécurisée.",
    en: "In-office whitening with medical LED light. Gain up to 6 shades whiter in a single safe 60-minute session.",
    ar: "تبييض بالعيادة بأحدث أجهزة الضوء الطبي. احصل على ابتسامة ناصعة في جلسة واحدة آمنة."
  },
  "service.ortho.title": {
    fr: "Orthodontie & Aligneurs Invisibles",
    en: "Orthodontics & Clear Aligners",
    ar: "تقويم الأسنان والمصففات الشفافة"
  },
  "service.ortho.desc": {
    fr: "Correction de l'alignement dentaire pour enfants et adultes. Aligneurs invisibles amovibles ou bagues céramiques.",
    en: "Teeth alignment correction for kids and adults. Clear removable aligners or discreet ceramic braces.",
    ar: "تصحيح اعوجاج الأسنان للأطفال والبالغين بمصففات شفافة غير مرئية أو أقواس خزفية."
  },
  "service.implants.title": {
    fr: "Implants Dentaires & Prothèses",
    en: "Dental Implants & Prosthetics",
    ar: "زراعة الأسنان والتركيبات"
  },
  "service.implants.desc": {
    fr: "Remplacement durable et naturel de dents manquantes avec implants en titane biocompatible et couronnes zircone.",
    en: "Long-lasting, natural replacement for missing teeth using biocompatible titanium implants and zirconia crowns.",
    ar: "تعويض دائم وطبيعي للأسنان المفقودة بزرعات التيتانيوم عالية الجودة وتيجان الزركون."
  },
  "service.pediatric.title": {
    fr: "Pédodontie (Soins Enfants)",
    en: "Pediatric Dentistry (Kids)",
    ar: "طب أسنان الأطفال"
  },
  "service.pediatric.desc": {
    fr: "Approche ludique et bienveillante pour les plus jeunes. Scellement des sillons, prévention et apprentissage du brossage.",
    en: "Fun, caring and gentle approach for children. Pit and fissure sealants, early prevention, and brushing education.",
    ar: "معاملة لطيفة وودية للأطفال للتخلص من أي خوف، مع علاج وحماية أسنان الحليب والأسنان الدائمة."
  },
  "service.emergency.title": {
    fr: "Urgences Dentaires",
    en: "Dental Emergencies",
    ar: "طوارئ الأسنان"
  },
  "service.emergency.desc": {
    fr: "Prise en charge prioritaire pour rage de dent, abcès, traumatisme ou dent fracturée le jour même.",
    en: "Priority same-day relief for acute toothache, abscesses, dental trauma, or chipped/broken teeth.",
    ar: "استقبال عاجل ذو أولوية لحالات الألم الحاد والالتهابات وكسور الأسنان في نفس اليوم."
  },

  // Doctors
  "doctors.badge": {
    fr: "Équipe Médicale",
    en: "Medical Team",
    ar: "الفريق الطبي"
  },
  "doctors.title": {
    fr: "Notre Équipe Médicale",
    en: "Our Medical Team",
    ar: "فريقنا الطبي المتخصص"
  },
  "doctors.subtitle": {
    fr: "Des chirurgiens-dentistes passionnés, constamment formés aux dernières innovations internationales.",
    en: "Passionate dental surgeons continually trained in the latest international dental innovations.",
    ar: "نخبة من جراحي وأطباء الأسنان المتخرجين من أرقى الجامعات ومواكبين لأحدث التطورات العالمية."
  },
  "doc1.name": {
    fr: "Dr. Yasmine Ben Salem",
    en: "Dr. Yasmine Ben Salem",
    ar: "د. ياسمين بن سالم"
  },
  "doc1.role": {
    fr: "Fondatrice & Chirurgien-Dentiste Implantologue",
    en: "Founder & Implantology Dental Surgeon",
    ar: "مؤسسة العيادة وجراحة وزراعة الأسنان"
  },
  "doc1.bio": {
    fr: "Diplômée de la Faculté de Médecine Dentaire de Monastir avec spécialisation universitaire en implantologie à Paris VII. Plus de 15 ans d'expérience.",
    en: "Graduate of the Faculty of Dental Medicine of Monastir with postgraduate implantology training at Paris VII. Over 15 years of surgical experience.",
    ar: "خريجة كلية طب الأسنان بالمنستير ومتخصصة في زراعة الأسنان بجامعة باريس السابعة. خبرة أكثر من 15 سنة."
  },
  "doc2.name": {
    fr: "Dr. Mehdi Khemir",
    en: "Dr. Mehdi Khemir",
    ar: "د. مهدي خميّر"
  },
  "doc2.role": {
    fr: "Spécialiste en Orthodontie & Esthétique",
    en: "Orthodontics & Smile Aesthetics Specialist",
    ar: "أخصائي تقويم وتجميل الأسنان"
  },
  "doc2.bio": {
    fr: "Expert certifié en aligneurs invisibles et design du sourire numérique (DSD). Passionné par l'harmonie faciale et les traitements discrets.",
    en: "Certified expert in clear aligners and Digital Smile Design (DSD). Dedicated to discreet orthodontic treatments and natural facial balance.",
    ar: "خبير معتمد في التقويم الشفاف الرقمي وتصميم الابتسامة. شغوف بالنتائج الطبيعية والجمالية المتناسقة."
  },
  "doc3.name": {
    fr: "Dr. Sonia Trabelsi",
    en: "Dr. Sonia Trabelsi",
    ar: "د. سنية الطرابلسي"
  },
  "doc3.role": {
    fr: "Pédodontie & Prévention Dentaire",
    en: "Pediatric Dentist & Preventive Care",
    ar: "أخصائية طب أسنان الأطفال والوقاية"
  },
  "doc3.bio": {
    fr: "Spécialisée dans les soins pédiatriques et l'accueil des patients anxieux. Sa méthode d'écoute transforme chaque visite d'enfant en moment rassurant.",
    en: "Dedicated to pediatric oral health and dental anxiety management. Her warm, playful approach makes children feel completely at home.",
    ar: "متخصصة في العناية بأسنان الأطفال وإزالة رهبة طبيب الأسنان بأسلوب تربوي لطيف ومحبب."
  },

  // About Page
  "about.badge": {
    fr: "Notre Histoire",
    en: "Our Story",
    ar: "قصتنا"
  },
  "about.title": {
    fr: "À Propos de Clinique Dentaire Sourire",
    en: "About Sourire Dental Clinic",
    ar: "حول عيادة الابتسامة لطب الأسنان"
  },
  "about.story_title": {
    fr: "Notre Histoire",
    en: "Our Story",
    ar: "قصة عيادتنا"
  },
  "about.story_p1": {
    fr: "Fondée en 2011 au cœur des Berges du Lac à Tunis, la Clinique Dentaire Sourire est née d'une vision simple : transformer la visite chez le dentiste en une expérience sereine, transparente et humaine.",
    en: "Founded in 2011 in the heart of Les Berges du Lac in Tunis, Sourire Dental Clinic was born from a simple vision: to turn dental visits into a serene, transparent, and humane experience.",
    ar: "تأسست عيادة الابتسامة سنة 2011 في قلب ضفاف البحيرة بتونس، انطلاقاً من رؤية واضحة: تحويل زيارة طبيب الأسنان إلى تجربة مريحة وإنسانية مبنية على الثقة والشفافية."
  },
  "about.story_p2": {
    fr: "Au fil des années, notre clinique s'est agrandie en réunissant sous un même toit toutes les spécialités de la médecine bucco-dentaire, tout en investissant constamment dans les équipements technologiques les plus avancés au monde.",
    en: "Over the years, our clinic has expanded to bring together all dental specialties under one roof, continually investing in the world's most advanced dental equipment.",
    ar: "على مدار السنوات، توسعت العيادة لتجمع تحت سقف واحد كافة تخصصات طب وجراحة الفم والأسنان، مع مواكبة أحدث التجهيزات والتقنيات الطبية العالمية."
  },
  "about.mission_title": {
    fr: "Notre Mission & Valeurs",
    en: "Our Mission & Values",
    ar: "مهمتنا وقيمنا"
  },
  "about.val1_title": {
    fr: "Écoute & Empathie",
    en: "Listening & Empathy",
    ar: "الاستماع والتعاطف"
  },
  "about.val1_desc": {
    fr: "Chaque patient est unique. Nous prenons le temps d'écouter vos craintes, d'expliquer chaque étape et de respecter votre rythme.",
    en: "Every patient is unique. We take the time to hear your concerns, explain every procedure, and match your comfort pace.",
    ar: "كل مريض حالة خاصة؛ نخصص الوقت الكافي لفهم احتياجاتكم وشرح الخيارات العلاجية بدقة وهدوء."
  },
  "about.val2_title": {
    fr: "Excellence & Rigueur",
    en: "Excellence & Precision",
    ar: "التميز والجودة العالية"
  },
  "about.val2_desc": {
    fr: "Matériaux haut de gamme certifiés CE, stérilisation médicale sans compromis et formation continue de toute notre équipe.",
    en: "Premium CE-certified materials, zero-compromise sterilization protocols, and continuous international training for all staff.",
    ar: "استخدام أجود المواد المعتمدة دولياً، وأقصى درجات التعقيم، والتكوين المستمر لكادرنا الطبي."
  },
  "about.val3_title": {
    fr: "Transparence des Soins",
    en: "Care Transparency",
    ar: "الشفافية والوضوح"
  },
  "about.val3_desc": {
    fr: "Diagnostic détaillé avec images à l'appui, devis clair remis avant tout traitement et explications sans jargon médical.",
    en: "Detailed visual diagnostics, clear written quotes provided before any treatment, and plain-language explanations.",
    ar: "تشخيص مرئي واضح بالصور والأشعة، مع تقديم كشف تكلفة مفصل قبل البدء بالعلاج دون مفاجآت."
  },
  "about.equip_title": {
    fr: "Nos Équipements Modernes",
    en: "Our Modern Equipment",
    ar: "تجهيزاتنا الحديثة"
  },
  "about.eq1": {
    fr: "Scanner intra-oral 3D : prise d'empreinte optique en quelques secondes, sans pâte désagréable.",
    en: "3D Intraoral Scanner: digital optical impressions taken in seconds without uncomfortable putty.",
    ar: "ماسح ضوئي ثلاثي الأبعاد: أخذ قياسات الفم رقمياً في ثوانٍ دون الحاجة للمعجون التقليدي."
  },
  "about.eq2": {
    fr: "Radiographie Panoramique & Cone Beam 3D (CBCT) à faible rayonnement pour des diagnostics ultra-précis.",
    en: "Low-radiation 3D Cone Beam (CBCT) & Panoramic X-Ray for ultra-precise 3D bone diagnostics.",
    ar: "تصوير إشعاعي مقطعي ثلاثي الأبعاد وبانورامي منخفض الإشعاع لتشخيص دقيق للعظام والأعصاب."
  },
  "about.eq3": {
    fr: "Laser dentaire chirurgical : traitements gingivaux doux, hémostase immédiate et cicatrisation accélérée.",
    en: "Surgical dental laser: gentle gum contouring, immediate hemostasis, and accelerated recovery.",
    ar: "ليزر الأسنان الجراحي: لعلاج اللثة بأقل ألم وسرعة شفاء قياسية."
  },
  "about.eq4": {
    fr: "Fauteuils ergonomiques avec écran interactif pour suivre votre plan de traitement en toute clarté.",
    en: "Ergonomic treatment chairs with interactive HD patient screens to review your treatment plan comfortably.",
    ar: "كراسي علاجية مريحة مزودة بشاشات تفاعلية لمتابعة خطة العلاج بوضوح تام."
  },

  // Testimonials
  "testi.badge": {
    fr: "Témoignages",
    en: "Testimonials",
    ar: "شهادات المرضى"
  },
  "testi.title": {
    fr: "Ce que disent nos patients",
    en: "What Our Patients Say",
    ar: "آراء مرضانا الكرام"
  },
  "testi.subtitle": {
    fr: "La satisfaction et le sourire de nos patients sont notre plus belle récompense.",
    en: "The healthy smiles and peace of mind of our patients are our greatest pride.",
    ar: "رضا مرضانا وابتسامتهم الجميلة هي أثمن نجاح نفتخر به."
  },
  "testi.t1_quote": {
    fr: "J'avais une phobie terrible du dentiste depuis l'enfance. Le Dr. Yasmine m'a réconcilié avec les soins : aucune douleur pour la pose de deux implants. Équipe formidable !",
    en: "I had an extreme phobia of dentists since childhood. Dr. Yasmine completely cured my anxiety: two implants placed without any pain at all. Truly wonderful team!",
    ar: "كنت أخاف جداً من طبيب الأسنان منذ طفولتي. الدكتورة ياسمين جعلتني أشعر باطمئنان تام وقامت بزراعة ضرسين دون أي ألم. شكراً لكل الفريق!"
  },
  "testi.t1_author": {
    fr: "Sami B. - Tunis",
    en: "Sami B. - Tunis",
    ar: "سامي ب. - تونس"
  },
  "testi.t2_quote": {
    fr: "Traitement par aligneurs invisibles avec le Dr. Mehdi. Résultat impeccable en 9 mois ! Tout le monde me complimente sur mon sourire.",
    en: "Clear aligner treatment with Dr. Mehdi. Flawless results within 9 months! Everyone compliments my smile now.",
    ar: "قمت بتركيب التقويم الشفاف مع الدكتور مهدي وحصلت على نتيجة رائعة في 9 أشهر فقط! أنصح بشدة بهذه العيادة."
  },
  "testi.t2_author": {
    fr: "Amira M. - La Marsa",
    en: "Amira M. - La Marsa",
    ar: "أميرة م. - المرسى"
  },
  "testi.t3_quote": {
    fr: "Mes deux enfants de 6 et 9 ans adorent le Dr. Sonia. Elle a une patience en or et leur a appris à bien se brosser les dents avec le sourire !",
    en: "My two children (ages 6 and 9) adore Dr. Sonia. She has absolute patience and taught them proper brushing with fun and smiles!",
    ar: "طفلاي (6 و 9 سنوات) يعشقان الدكتورة سنية. صبرها وتعاملها اللطيف جعل زيارة طبيب الأسنان موعداً مفضلاً لديهما."
  },
  "testi.t3_author": {
    fr: "Karim & Leila T. - Carthage",
    en: "Karim & Leila T. - Carthage",
    ar: "كريم وليلى ط. - قرطاج"
  },

  // CTA Banner
  "cta.banner_title": {
    fr: "Prêt(e) à retrouver un sourire éclatant et sain ?",
    en: "Ready to rediscover a bright, healthy smile?",
    ar: "هل أنت مستعد لاستعادة ابتسامة صحية ومشرقة؟"
  },
  "cta.banner_subtitle": {
    fr: "Prenez rendez-vous en ligne en moins de 2 minutes ou échangez avec notre assistant virtuel.",
    en: "Book online in less than 2 minutes or chat right now with our virtual assistant.",
    ar: "احجز موعدك عبر الإنترنت في دقيقتين أو تواصل مباشرة مع مساعدنا الذكي."
  },
  "cta.banner_btn": {
    fr: "Prendre rendez-vous",
    en: "Schedule Appointment",
    ar: "احجز موعدك الآن"
  },

  // Contact Page & Appointment Form
  "contact.badge": {
    fr: "Rendez-vous",
    en: "Appointments",
    ar: "المواعيد"
  },
  "contact.title": {
    fr: "Contact & Prise de Rendez-vous",
    en: "Contact & Book an Appointment",
    ar: "الاتصال وحجز المواعيد"
  },
  "contact.subtitle": {
    fr: "Remplissez le formulaire ci-dessous ou contactez-nous directement par téléphone ou WhatsApp.",
    en: "Fill out the appointment form below or reach us directly via phone or WhatsApp.",
    ar: "املأ استمارة الحجز أدناه أو تواصل معنا مباشرة عبر الهاتف أو تطبيق واتساب."
  },
  "contact.form_title": {
    fr: "Demande de Rendez-vous en Ligne",
    en: "Online Appointment Request",
    ar: "طلب موعد عبر الإنترنت"
  },
  "contact.field_name": {
    fr: "Nom et Prénom *",
    en: "Full Name *",
    ar: "الاسم واللقب *"
  },
  "contact.ph_name": {
    fr: "Ex: Mohamed Ben Ali",
    en: "e.g. Mohamed Ben Ali",
    ar: "مثال: محمد بن علي"
  },
  "contact.field_phone": {
    fr: "Numéro de Téléphone *",
    en: "Phone Number *",
    ar: "رقم الهاتف *"
  },
  "contact.ph_phone": {
    fr: "Ex: +216 98 123 456",
    en: "e.g. +216 98 123 456",
    ar: "مثال: 456 123 98 216+"
  },
  "contact.field_email": {
    fr: "Adresse Email",
    en: "Email Address",
    ar: "البريد الإلكتروني"
  },
  "contact.ph_email": {
    fr: "Ex: mohamed@email.tn",
    en: "e.g. mohamed@email.tn",
    ar: "مثال: mohamed@email.tn"
  },
  "contact.field_service": {
    fr: "Soin Souhaité *",
    en: "Desired Service *",
    ar: "نوع الخدمة المطلوبة *"
  },
  "contact.select_service_default": {
    fr: "-- Sélectionnez un service --",
    en: "-- Select a service --",
    ar: "-- اختر نوع الخدمة --"
  },
  "contact.service_consult": {
    fr: "Consultation & Bilan complet",
    en: "Consultation & Check-up",
    ar: "فحص أولي واستشارة شاملة"
  },
  "contact.service_cleaning": {
    fr: "Détartrage & Polissage",
    en: "Cleaning & Polishing",
    ar: "تنظيف الجير وتلميع الأسنان"
  },
  "contact.service_whitening": {
    fr: "Blanchiment dentaire",
    en: "Teeth Whitening",
    ar: "تبييض الأسنان"
  },
  "contact.service_ortho": {
    fr: "Orthodontie / Aligneurs",
    en: "Orthodontics / Aligners",
    ar: "تقويم الأسنان / مصففات"
  },
  "contact.service_implants": {
    fr: "Implants & Prothèses",
    en: "Implants & Prosthetics",
    ar: "زراعة الأسنان والتركيبات"
  },
  "contact.service_pediatric": {
    fr: "Dentisterie pour enfants",
    en: "Pediatric Dentistry",
    ar: "طب أسنان الأطفال"
  },
  "contact.service_emergency": {
    fr: "Urgence dentaire (douleur aiguë)",
    en: "Dental Emergency (Acute pain)",
    ar: "حالة طارئة (ألم حاد)"
  },
  "contact.field_datetime": {
    fr: "Date et Heure Souhaitées *",
    en: "Preferred Date & Time *",
    ar: "التاريخ والوقت المفضل *"
  },
  "contact.field_message": {
    fr: "Message ou Précisions (facultatif)",
    en: "Notes or Details (optional)",
    ar: "ملاحظات أو تفاصيل إضافية (اختياري)"
  },
  "contact.ph_message": {
    fr: "Décrivez brièvement vos attentes ou vos symptômes...",
    en: "Briefly describe your symptoms or expectations...",
    ar: "صف بإيجاز ما تشعر به أو سبب الزيارة..."
  },
  "contact.btn_submit": {
    fr: "Envoyer ma demande de rendez-vous",
    en: "Submit Appointment Request",
    ar: "تأكيد وإرسال طلب الموعد"
  },
  "contact.status_sending": {
    fr: "Envoi en cours...",
    en: "Sending your request...",
    ar: "جاري الإرسال..."
  },
  "contact.status_success": {
    fr: "Votre demande de rendez-vous a été reçue avec succès ! Notre équipe vous contactera par téléphone dans les plus brefs délais pour confirmer l'horaire précis.",
    en: "Your appointment request was received successfully! Our team will call you shortly to confirm the exact time slot.",
    ar: "تم استلام طلب موعدك بنجاح! سيتصل بك فريقنا هاتفياً في أقرب وقت لتأكيد الموعد النهائي."
  },
  "contact.status_error": {
    fr: "Désolé, une erreur est survenue lors de l'envoi. Veuillez nous appeler directement au +216 71 860 000.",
    en: "Sorry, an error occurred while sending. Please call us directly at +216 71 860 000.",
    ar: "عذراً، حدث خطأ أثناء الإرسال. يرجى الاتصال بنا مباشرة على الهاتف 000 860 71 216+."
  },
  "contact.err_invalid_phone": {
    fr: "Veuillez saisir un numéro de téléphone valide (au moins 6 chiffres).",
    en: "Please enter a valid phone number (at least 6 digits).",
    ar: "يرجى إدخال رقم هاتف صحيح (6 أرقام على الأقل)."
  },
  "contact.err_invalid_email": {
    fr: "Veuillez saisir une adresse email valide.",
    en: "Please enter a valid email address.",
    ar: "يرجى إدخال عنوان بريد إلكتروني صحيح."
  },

  // Contact Info Sidebar
  "info.title": {
    fr: "Informations Pratiques",
    en: "Practical Information",
    ar: "معلومات عملية"
  },
  "info.landline_label": {
    fr: "Fixe :",
    en: "Landline:",
    ar: "الهاتف القار:"
  },
  "info.mobile_label": {
    fr: "Mobile / WhatsApp :",
    en: "Mobile / WhatsApp:",
    ar: "الجوال / واتساب:"
  },
  "info.address_title": {
    fr: "Adresse de la Clinique",
    en: "Clinic Address",
    ar: "عنوان العيادة"
  },
  "info.address_val": {
    fr: "Rue du Lac Constance, Immeuble Sourire, Les Berges du Lac 1, 1053 Tunis, Tunisie",
    en: "Rue du Lac Constance, Sourire Building, Les Berges du Lac 1, 1053 Tunis, Tunisia",
    ar: "نهج بحيرة كونستانس، عمارة الابتسامة، ضفاف البحيرة 1، 1053 تونس العاصمة"
  },
  "info.phone_title": {
    fr: "Téléphone & WhatsApp",
    en: "Phone & WhatsApp",
    ar: "الهاتف وواتساب"
  },
  "info.hours_title": {
    fr: "Horaires d'Ouverture",
    en: "Opening Hours",
    ar: "أوقات العمل"
  },
  "info.hours_mon_fri": {
    fr: "Lundi - Vendredi : 08:00 - 18:00",
    en: "Monday - Friday: 08:00 - 18:00",
    ar: "الإثنين - الجمعة: 08:00 - 18:00"
  },
  "info.hours_sat": {
    fr: "Samedi : 08:00 - 13:00",
    en: "Saturday: 08:00 - 13:00",
    ar: "السبت: 08:00 - 13:00"
  },
  "info.hours_sun": {
    fr: "Dimanche : Fermé (Urgences sur appel)",
    en: "Sunday: Closed (On-call emergencies)",
    ar: "الأحد: مغلق (الطوارئ عند الاتصال)"
  },
  "info.access_title": {
    fr: "Accès & Parking",
    en: "Access & Parking",
    ar: "الموقف وسهولة الوصول"
  },
  "info.access_desc": {
    fr: "Parking privé gratuit réservé à nos patients devant la clinique. Accès PMR (rez-de-chaussée de plain-pied et ascenseur).",
    en: "Free private parking reserved for our patients directly in front. Full wheelchair and PRM access (ground floor ramp and wide elevator).",
    ar: "موقف سيارات خاص ومجاني لمرضى العيادة. وصول ميسر لأصحاب الهمم وذوي الاحتياجات الخاصة."
  },
  "info.emergency_box_title": {
    fr: "Urgence Dentaire Immédiate ?",
    en: "Immediate Dental Emergency?",
    ar: "حالة طوارئ مستعجلة؟"
  },
  "info.emergency_box_desc": {
    fr: "En cas de douleur violente, choc ou gonflement soudain, appelez notre ligne prioritaire au +216 98 123 456 ou le SAMU au 190.",
    en: "In case of severe acute pain, trauma, or sudden facial swelling, call our emergency line at +216 98 123 456 or national emergency 190.",
    ar: "في حالات الألم الشديد أو النزيف أو التورم، اتصل بخط الطوارئ المباشر: 456 123 98 216+ أو الإسعاف 190."
  },

  // Footer
  "footer.desc": {
    fr: "Clinique dentaire pluridisciplinaire d'excellence à Tunis. Soins préventifs, esthétiques et chirurgicaux pour un sourire rayonnant de santé.",
    en: "Multidisciplinary center of dental excellence in Tunis. Preventive, cosmetic, and surgical care for a glowing, healthy smile.",
    ar: "عيادة أسنان متعددة التخصصات بضفاف البحيرة بتونس. رعاية وقائية وتجميلية وجراحية متطورة لابتسامة تنبض بالصحة."
  },
  "footer.quick_links": {
    fr: "Navigation Rapide",
    en: "Quick Links",
    ar: "روابط سريعة"
  },
  "footer.specialties": {
    fr: "Spécialités",
    en: "Specialties",
    ar: "تخصصاتنا"
  },
  "footer.legal_title": {
    fr: "Mentions Légales",
    en: "Legal Notice",
    ar: "إشعار قانوني"
  },
  "footer.disclaimer": {
    fr: "Ce site web fournit des informations générales à titre indicatif et ne remplace en aucun cas une consultation médicale auprès d'un praticien qualifié.",
    en: "This website provides general information and does not replace a professional medical consultation.",
    ar: "يوفر هذا الموقع معلومات عامة وإرشادية فقط، ولا يغني بأي شكل من الأشكال عن الاستشارة الطبية المباشرة لدى طبيب مختص."
  },
  "footer.rights": {
    fr: "© 2026 Clinique Dentaire Sourire. Tous droits réservés.",
    en: "© 2026 Clinique Dentaire Sourire. All rights reserved.",
    ar: "© 2026 عيادة الابتسامة لطب الأسنان. جميع الحقوق محفوظة."
  },

  // Chatbot UI strings
  "chat.bubble_title": {
    fr: "Discussion en direct",
    en: "Live Chat",
    ar: "محادثة مباشرة"
  },
  "chat.header_title": {
    fr: "Clinique Sourire - Assistant",
    en: "Sourire Clinic - Assistant",
    ar: "المساعد الذكي للعيادة"
  },
  "chat.status_online": {
    fr: "En ligne",
    en: "Online",
    ar: "متصل الآن"
  },
  "chat.close": {
    fr: "Fermer la discussion",
    en: "Close chat",
    ar: "إغلاق المحادثة"
  },
  "chat.reset": {
    fr: "Nouvelle conversation",
    en: "New conversation",
    ar: "محادثة جديدة"
  },
  "chat.welcome_msg": {
    fr: "Bonjour ! 😊 Je suis l'assistant virtuel de la Clinique Dentaire Sourire à Tunis. Comment puis-je vous aider aujourd'hui ?",
    en: "Hello! 😊 I am the virtual receptionist for Sourire Dental Clinic in Tunis. How may I assist you today?",
    ar: "أهلاً بك! 😊 أنا المساعد الذكي لعيادة الابتسامة لطب الأسنان بتونس. كيف يمكنني مساعدتك اليوم؟"
  },
  "chat.qr_appointment": {
    fr: "📅 Prendre rendez-vous",
    en: "📅 Book an appointment",
    ar: "📅 حجز موعد"
  },
  "chat.qr_services": {
    fr: "🦷 Nos soins & tarifs",
    en: "🦷 Our services & prices",
    ar: "🦷 الخدمات والأسعار"
  },
  "chat.qr_hours": {
    fr: "⏰ Horaires & adresse",
    en: "⏰ Hours & address",
    ar: "⏰ المواعيد والعنوان"
  },
  "chat.qr_human": {
    fr: "💬 Parler à un humain",
    en: "💬 Talk to a human",
    ar: "💬 التحدث مع موظف"
  },
  "chat.placeholder": {
    fr: "Écrivez votre message ici...",
    en: "Type your message here...",
    ar: "اكتب رسالتك هنا..."
  },
  "chat.send": {
    fr: "Envoyer",
    en: "Send",
    ar: "إرسال"
  },
  "chat.typing": {
    fr: "L'assistant écrit...",
    en: "Assistant is typing...",
    ar: "المساعد يكتب..."
  },
  "chat.disclaimer": {
    fr: "Informations générales uniquement, ne remplace pas un avis médical.",
    en: "General information only, not medical advice.",
    ar: "معلومات إرشادية عامة، لا تغني عن الاستشارة الطبية."
  },
  "chat.human_contact_text": {
    fr: "Vous souhaitez échanger directement avec notre secrétariat médical ? Nous sommes à votre écoute :",
    en: "Would you like to speak directly with our reception team? We are at your service:",
    ar: "هل ترغب في التحدث مباشرة مع فريق الاستقبال؟ يسعدنا التواصل معك:"
  },
  "chat.call_clinic": {
    fr: "📞 Appeler le +216 71 860 000",
    en: "📞 Call +216 71 860 000",
    ar: "📞 الاتصال: 000 860 71 216+"
  },
  "chat.whatsapp_clinic": {
    fr: "💬 WhatsApp (+216 98 123 456)",
    en: "💬 WhatsApp (+216 98 123 456)",
    ar: "💬 عبر واتساب (456 123 98 216+)"
  },
  "chat.booking_confirmed": {
    fr: "✅ Votre demande de rendez-vous a été transmise à notre secrétariat. Nous vous appellerons pour la confirmation définitive !",
    en: "✅ Your appointment request has been submitted to our reception desk. We will call you for final confirmation!",
    ar: "✅ تم تسجيل طلب موعدك وإرساله إلى قسم الاستقبال. سنتصل بك لتأكيد الموعد النهائي!"
  },
  "chat.booking_failed": {
    fr: "⚠️ Nous n'avons pas pu enregistrer automatiquement le rendez-vous. Veuillez nous appeler au +216 71 860 000.",
    en: "⚠️ We could not save the appointment automatically. Please call us at +216 71 860 000.",
    ar: "⚠️ تعذر تسجيل الموعد تلقائياً. يرجى الاتصال بنا على 000 860 71 216+."
  },
  "chat.booking_default_reply": {
    fr: "Merci ! Vos informations de rendez-vous ont bien été notées.",
    en: "Thank you! Your appointment details have been noted.",
    ar: "شكراً لك! تم تسجيل تفاصيل موعدك."
  },
  "chat.label_name": {
    fr: "Nom :",
    en: "Name:",
    ar: "الاسم:"
  },
  "chat.label_phone": {
    fr: "Tél :",
    en: "Phone:",
    ar: "الهاتف:"
  },
  "chat.label_date": {
    fr: "Date :",
    en: "Date:",
    ar: "التاريخ:"
  },
  "chat.label_service": {
    fr: "Soin :",
    en: "Service:",
    ar: "الخدمة:"
  },
  "chat.error_msg": {
    fr: "Désolé, une petite erreur est survenue lors de la communication. Veuillez réessayer ou nous joindre au +216 71 860 000.",
    en: "Sorry, a temporary issue occurred. Please try again or reach us at +216 71 860 000.",
    ar: "عذراً، حدث خطأ مؤقت في الاتصال. يرجى المحاولة مرة أخرى أو الاتصال بنا على 000 860 71 216+."
  }
};

// Helper function to get text for a given key in current language
function getTranslation(key, lang = 'fr') {
  if (translations[key] && translations[key][lang]) {
    return translations[key][lang];
  }
  // Fallback to French if language or key missing
  if (translations[key] && translations[key]['fr']) {
    return translations[key]['fr'];
  }
  return key;
}

// Make accessible in both browser window and Node.js if needed
if (typeof window !== 'undefined') {
  window.translations = translations;
  window.getTranslation = getTranslation;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { translations, getTranslation };
}

