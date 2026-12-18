/* ============================================================
   content.js  —  THE ONLY FILE YOU NEED TO EDIT
   Everything on the site is generated from this object.

   BILINGUAL: any text can be either
       "plain string"            → shown in both languages
       { en: "...", ar: "..." }  → shown per language

   **double asterisks** mark bold words in the About paragraphs.

   English prose is taken from Gehad_Alshabi_CV_EN.pdf (2026 edition).
   Arabic is a translation of that same content.
   ============================================================ */

window.CONTENT = {

  /* ---------- 1. IDENTITY ---------- */
  identity: {
    name:   { en: "Gehad Fatehi Alshabi", ar: "جهاد فتحي الشعبي" },
    handle: "jeemdev",
    // the rotating titles under the name
    roles: [
      { en: "Mechatronics Engineer",     ar: "مهندس ميكاترونكس" },
      { en: "CAD/CAM Engineer",          ar: "مهندس CAD/CAM" },
      { en: "Industrial Automation",     ar: "الأتمتة الصناعية" },
      { en: "Software & AI Automation",  ar: "البرمجيات وأتمتة الذكاء الاصطناعي" },
    ],
    tagline: {
      en: "Mechatronics engineer — I work where mechanical design, electrical control and automation meet, and build the software and infrastructure that runs alongside them.",
      ar: "مهندس ميكاترونكس — أعمل حيث يلتقي التصميم الميكانيكي والتحكّم الكهربائي والأتمتة، وأبني البرمجيات والبنية التحتية التي تعمل إلى جانبها.",
    },
    location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" },
    avatar:   "assets/img/avatar.jpg",
    initials: "GA",            // shown if the photo cannot load
    available: true,
  },

  /* ---------- 2. CONTACT ---------- */
  contact: {
    email:    "gehadalshabi@gmail.com",
    phone:    "+966 53 859 0948",
    whatsapp: "https://wa.me/966538590948",
    linkedin: "https://www.linkedin.com/in/gehad-al-shabi",
    googlePlay: "https://play.google.com/store/apps/details?id=com.golazo.wc2026",
    // shown on the Google Play card in the contact section
    apps: "GOLAZO!, Trading Index, Brieflix",
    // Formspree endpoint. Empty = the form opens the visitor's mail client.
    formEndpoint: "https://formspree.io/f/mjykezjy",
  },

  /* ---------- 3. STATS (hero) ---------- */
  stats: [
    { value: "4+", label: { en: "Years hands-on",      ar: "سنوات من الخبرة العملية" } },
    { value: "3",  label: { en: "Apps on Google Play", ar: "تطبيقات على Google Play" } },
  ],

  /* ---------- 4. ABOUT ---------- */
  about: {
    body: [
      {
        en: "I'm a **mechatronics engineer** based in Riyadh. My work sits where mechanical, electrical and control engineering overlap: designing and installing control panels for industrial machines, laying out power distribution for solar PV systems, and building a remote I/O module that lets equipment on different protocols run as one system.",
        ar: "أنا **مهندس ميكاترونكس** مقيم في الرياض. يقع عملي عند تقاطع الهندسة الميكانيكية والكهربائية وهندسة التحكّم: تصميم وتركيب لوحات التحكّم للآلات الصناعية، ووضع مخططات توزيع الطاقة لأنظمة الطاقة الشمسية، وبناء وحدة إدخال وإخراج بعيدة تتيح لمعدّات تعمل ببروتوكولات مختلفة أن تُدار كنظام واحد.",
      },
      {
        en: "Today that takes the form of **CAD/CAM work** at a stainless steel fabrication plant. I installed, commissioned and maintain the plant's 3 kW fiber laser cutting machine, design parts in SolidWorks and AutoCAD, and turn engineering drawings into production-ready DXF/DWG cutting files with optimized nesting and cutting parameters. I'm HSE trained, and I care as much about how safely something is built as how well.",
        ar: "ويأخذ ذلك اليوم شكل **عمل CAD/CAM** في مصنع لتشكيل الستانلس ستيل. ركّبت ماكينة القص بالفايبر ليزر بقدرة 3 كيلوواط في المصنع وشغّلتها وأتولّى صيانتها، وأصمّم القطع باستخدام SolidWorks وAutoCAD، وأحوّل الرسومات الهندسية إلى ملفات قص DXF/DWG جاهزة للإنتاج مع توزيع محسّن للقطع وضبط دقيق لمعاملات القص. لديّ تدريب في الصحة والسلامة والبيئة، وأهتم بسلامة التنفيذ بقدر اهتمامي بجودته.",
      },
      {
        en: "The other half of my work is **software**. I built my company's WhatsApp customer service chatbot on Node.js and the WhatsApp Cloud API, and I run three Android apps published on Google Play, backed by TypeScript APIs, Redis and Docker on an Ubuntu server I provision, secure and back up myself.",
        ar: "والنصف الآخر من عملي هو **البرمجة**. طوّرت روبوت محادثة واتساب لخدمة عملاء الشركة باستخدام Node.js وواجهة WhatsApp Cloud API، وأدير ثلاثة تطبيقات أندرويد منشورة على Google Play، تدعمها واجهات برمجية بلغة TypeScript مع Redis وDocker على خادم Ubuntu أجهّزه وأؤمّنه وأنسخه احتياطياً بنفسي.",
      },
    ],
    facts: [
      { k: { en: "Based in",  ar: "المقر" },      v: { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" } },
      { k: { en: "Education", ar: "التعليم" },    v: { en: "B.Sc. Mechatronics Engineering, Sana'a University, Jun 2024", ar: "بكالوريوس هندسة الميكاترونكس، جامعة صنعاء، يونيو 2024" } },
      { k: { en: "Arabic",    ar: "العربية" },    v: { en: "Native", ar: "اللغة الأم" } },
      { k: { en: "English",   ar: "الإنجليزية" }, v: { en: "Professional working proficiency (C1)", ar: "مستوى مهني متقدّم (C1)" } },
    ],
  },

  /* ---------- 5. SKILLS ---------- */
  skills: [
    {
      group: { en: "Automation & Control", ar: "الأتمتة والتحكّم" },
      items: [
        { en: "Industrial control panels", ar: "لوحات التحكّم الصناعية" },
        { en: "Classic control circuits",  ar: "دوائر التحكّم الكلاسيكي" },
        "Modbus", "Profibus", "EtherNet/IP",
        { en: "PLC programming", ar: "برمجة المتحكّمات PLC" },
        "Siemens", "Allen-Bradley", "Schneider Electric",
      ],
      note: { en: "PLC work from university coursework and the graduation project.",
              ar: "خبرة PLC من المقررات الجامعية ومشروع التخرج." },
    },
    {
      group: "CAD/CAM",
      items: [
        "SolidWorks",
        { en: "3D modeling",   ar: "النمذجة ثلاثية الأبعاد" },
        { en: "Sheet metal",   ar: "الصاج المعدني" },
        { en: "Flat patterns", ar: "فرد الصاج" },
        "AutoCAD",
        { en: "2D drafting",   ar: "الرسم ثنائي الأبعاد" },
        "DXF / DWG", "CypCut", "CypNest",
        { en: "Shop drawings", ar: "الرسومات التنفيذية" },
      ],
    },
    {
      group: { en: "Manufacturing", ar: "التصنيع" },
      items: [
        { en: "CNC fiber laser cutting",                 ar: "القص بالفايبر ليزر CNC" },
        { en: "Machine installation & commissioning",    ar: "تركيب الماكينات وتشغيلها" },
        { en: "Nesting optimization",                    ar: "تحسين توزيع القطع (Nesting)" },
        { en: "Laser parameters (power, speed, focus, assist gas)", ar: "معاملات الليزر (القدرة، السرعة، البؤرة، غاز المساعدة)" },
        { en: "Stainless steel fabrication",             ar: "تشكيل الستانلس ستيل" },
        { en: "Sheet metal design for bending",          ar: "تصميم الصاج للثني" },
      ],
    },
    {
      group: { en: "Electrical & Energy", ar: "الكهرباء والطاقة" },
      items: [
        { en: "Solar PV design & installation", ar: "تصميم وتركيب أنظمة الطاقة الشمسية" },
        { en: "Power distribution layouts",     ar: "مخططات توزيع الطاقة" },
        { en: "Electrical troubleshooting",     ar: "تشخيص الأعطال الكهربائية" },
        { en: "Maintenance",                    ar: "الصيانة" },
        { en: "HSE",                            ar: "الصحة والسلامة والبيئة (HSE)" },
      ],
    },
    {
      group: { en: "Software & AI Automation", ar: "البرمجيات والأتمتة بالذكاء الاصطناعي" },
      items: [
        "JavaScript", "TypeScript", "Python", "C", "C++", "Node.js", "React Native",
        { en: "REST APIs", ar: "واجهات REST" },
        "Redis", "Docker",
        { en: "Linux server administration", ar: "إدارة خوادم Linux" },
        "WhatsApp Cloud API (Meta)",
        { en: "LLM integration", ar: "دمج نماذج اللغة الكبيرة (LLM)" },
      ],
    },
    {
      group: { en: "Engineering Tools", ar: "البرامج الهندسية" },
      items: ["MATLAB", "Proteus", "Multisim", "Cisco Packet Tracer", "Microsoft Office (Word, Excel, PowerPoint)"],
    },
    {
      group: { en: "Soft Skills", ar: "المهارات الشخصية" },
      items: [
        { en: "Problem solving",          ar: "حل المشكلات" },
        { en: "Communication & teamwork", ar: "التواصل والعمل الجماعي" },
        { en: "Time management",          ar: "إدارة الوقت" },
        { en: "Adaptability",             ar: "القدرة على التكيّف" },
      ],
    },
  ],

  /* ---------- 6. EXPERIENCE — the circuit timeline ----------
     Newest first. edu: true marks the degree, drawn as its own node.
     files: certificate buttons that open in the in-page viewer.
  ------------------------------------------------------------ */
  experience: [
    {
      role:     { en: "CAD/CAM Engineer", ar: "مهندس CAD/CAM" },
      company:  { en: "Masdar Al Maaden", ar: "شركة مصدر المعادن" },
      period:   { en: "Dec 2025 – Present", ar: "ديسمبر 2025 – حتى الآن" },
      location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" },
      points: [
        { en: "Installed and commissioned the plant's HSG 3 kW CNC fiber laser cutting machine, and carry out its regular maintenance.",
          ar: "تركيب وتشغيل ماكينة القص بالفايبر ليزر CNC من HSG بقدرة 3 كيلوواط في المصنع، والقيام بصيانتها الدورية." },
        { en: "Design stainless steel parts and products in SolidWorks and AutoCAD, including 3D models, sheet metal flat patterns for bending, and shop drawings.",
          ar: "تصميم قطع ومنتجات الستانلس ستيل باستخدام SolidWorks وAutoCAD، بما في ذلك النماذج ثلاثية الأبعاد وفرد الصاج (Flat Pattern) للثني والرسومات التنفيذية." },
        { en: "Convert customer and engineering drawings into production-ready 2D DXF/DWG cutting files for CNC fiber laser cutting machines.",
          ar: "تحويل رسومات العملاء والرسومات الهندسية إلى ملفات قص ثنائية الأبعاد (DXF/DWG) جاهزة للإنتاج على ماكينات القص بالفايبر ليزر CNC." },
        { en: "Nest parts on stainless steel sheets using CypNest to maximize material utilization and reduce scrap.",
          ar: "توزيع القطع على ألواح الستانلس ستيل (Nesting) باستخدام CypNest لرفع كفاءة استغلال الخامات وتقليل الهدر." },
        { en: "Program and run cutting jobs in CypCut, setting laser power, cutting speed, focus position and assist gas for each sheet thickness.",
          ar: "برمجة وتشغيل أوامر القص عبر CypCut، وضبط قدرة الليزر وسرعة القص وموضع البؤرة وغاز المساعدة حسب سماكة اللوح." },
        { en: "Coordinate with machine operators and the production team to deliver orders accurately and on schedule.",
          ar: "التنسيق مع مشغّلي الماكينات وفريق الإنتاج لتنفيذ الطلبات بدقة وفي الوقت المحدد." },
        { en: "Developed and deployed the company's WhatsApp customer service chatbot (Node.js, WhatsApp Cloud API) that routes orders to sales management and complaints to management, and gives customers instant access to branch and workshop locations, branch ratings and company contacts.",
          ar: "تطوير وإطلاق روبوت محادثة واتساب لخدمة عملاء الشركة (Node.js وWhatsApp Cloud API) يوجّه الطلبات إلى إدارة المبيعات والشكاوى إلى الإدارة، ويتيح للعملاء الوصول الفوري إلى مواقع الفروع والورش وتقييمات الفروع وبيانات التواصل مع الشركة." },
      ],
      tags: [{ en: "HSG 3 kW fiber laser", ar: "فايبر ليزر HSG بقدرة 3 كيلوواط" }, "SolidWorks", "AutoCAD", "CypCut", "CypNest", "Node.js", "WhatsApp Cloud API"],
    },
    {
      role:     { en: "Mechatronics Engineer", ar: "مهندس ميكاترونكس" },
      company:  { en: "Mashaal Electrical Engineering", ar: "مكتب مشعل للهندسة الكهربائية" },
      period:   { en: "Jan 2025 – Aug 2025", ar: "يناير 2025 – أغسطس 2025" },
      location: { en: "Sana'a, Yemen", ar: "صنعاء، اليمن" },
      points: [
        { en: "Designed power distribution layouts for residential and commercial solar PV systems.",
          ar: "تصميم مخططات توزيع الطاقة لأنظمة الطاقة الشمسية السكنية والتجارية." },
        { en: "Designed and installed classic control systems and control panels for industrial machines.",
          ar: "تصميم وتركيب أنظمة ولوحات التحكّم الكلاسيكي للآلات الصناعية." },
        { en: "Coordinated with technicians on site during mounting, wiring, installation and maintenance.",
          ar: "التنسيق مع الفنيين في الموقع أثناء التثبيت والتوصيل والتركيب والصيانة." },
        { en: "Performed safety inspections and installation quality assessments to ensure compliance and reliable system performance.",
          ar: "إجراء فحوصات السلامة وتقييم جودة التركيبات لضمان المطابقة وكفاءة أداء الأنظمة." },
      ],
      tags: [
        { en: "Solar PV", ar: "الطاقة الشمسية" },
        { en: "Control panels", ar: "لوحات التحكّم" },
        { en: "Industrial automation", ar: "الأتمتة الصناعية" },
        "HSE",
      ],
    },
    {
      role:     { en: "Mechanical Engineering Trainee", ar: "متدرب هندسة ميكانيكية" },
      company:  { en: "United Engineering & Automobile Co. Ltd.", ar: "الشركة المتحدة للهندسة والسيارات المحدودة" },
      period:   { en: "Sep 2024 – Dec 2024", ar: "سبتمبر 2024 – ديسمبر 2024" },
      location: { en: "Sana'a, Yemen", ar: "صنعاء، اليمن" },
      points: [
        { en: "Applied mechanical engineering principles to vehicle maintenance and repair.",
          ar: "تطبيق مبادئ الهندسة الميكانيكية في صيانة وإصلاح المركبات." },
        { en: "Performed technical troubleshooting and diagnosis of mechanical faults.",
          ar: "تنفيذ أعمال التشخيص الفني وحل الأعطال الميكانيكية." },
      ],
      tags: [{ en: "Mechanical", ar: "ميكانيكا" }, { en: "Diagnostics", ar: "التشخيص" }],
      files: [
        { label: { en: "Training certificate", ar: "شهادة التدريب" },
          file: "assets/certificates/ueaco-training.jpg", type: "image" },
      ],
    },
    {
      edu:      true,
      role:     { en: "B.Sc. Mechatronics Engineering", ar: "بكالوريوس هندسة الميكاترونكس" },
      company:  { en: "Sana'a University", ar: "جامعة صنعاء" },
      period:   { en: "Jun 2024", ar: "يونيو 2024" },
      location: { en: "Sana'a, Yemen", ar: "صنعاء، اليمن" },
      points: [
        { en: "Graduation project: Remote I/O Module (RIOM) and protocol converter for Modbus, Profibus and EtherNet/IP.",
          ar: "مشروع التخرج: وحدة إدخال وإخراج بعيدة (RIOM) ومحوّل بروتوكولات لـ Modbus وProfibus وEtherNet/IP." },
      ],
      tags: [],
    },
    {
      role:     { en: "Electrical Technician", ar: "فني كهربائي" },
      company:  { en: "Solar Care for Solar Energy", ar: "شركة سولار كير للطاقة الشمسية" },
      period:   { en: "May 2019 – Dec 2021", ar: "مايو 2019 – ديسمبر 2021" },
      location: { en: "Sana'a, Yemen", ar: "صنعاء، اليمن" },
      points: [
        { en: "Installed and commissioned solar power systems for customers.",
          ar: "تركيب وتشغيل أنظمة الطاقة الشمسية للعملاء." },
        { en: "Installed and maintained electrical systems and control panels.",
          ar: "تركيب وصيانة الأنظمة الكهربائية ولوحات التحكّم." },
        { en: "Performed maintenance and troubleshooting of electrical equipment.",
          ar: "صيانة الأجهزة الكهربائية وتشخيص أعطالها." },
      ],
      tags: [{ en: "Solar energy", ar: "الطاقة الشمسية" }, { en: "Electrical", ar: "الكهرباء" }, { en: "Maintenance", ar: "الصيانة" }],
    },
  ],

  /* ---------- 7. EDUCATION & CERTIFICATIONS ----------
     degree      : the wide card at the top
     certificates: the cards below it
     files[].lang: "en" | "ar" → offer that file only in that language
  ------------------------------------------------------------ */
  degree: {
    title: { en: "Bachelor of Science in Mechatronics Engineering", ar: "بكالوريوس العلوم في هندسة الميكاترونكس" },
    meta:  { en: "Sana'a University · Sana'a, Yemen · Jun 2024", ar: "جامعة صنعاء · صنعاء، اليمن · يونيو 2024" },
    highlights: [
      { en: "Final grade: 76.47%", ar: "التقدير النهائي: 76.47%" },
      { en: "Program taught in English", ar: "البرنامج يُدرَّس باللغة الإنجليزية" },
      { en: "Graduation project: RIOM & protocol converter", ar: "مشروع التخرج: وحدة RIOM ومحوّل البروتوكولات" },
    ],
    files: [
      { label: { en: "Taught in English", ar: "إفادة الدراسة بالإنجليزية" },
        file: "assets/certificates/medium-of-instruction-english.pdf", type: "pdf" },
      { label: { en: "Graduation project report", ar: "تقرير مشروع التخرج" },
        file: "assets/certificates/riom-graduation-project.pdf", type: "pdf" },
    ],
  },
  certificates: [
    {
      title: { en: "HSE Engineering Specialization", ar: "تخصص هندسة الصحة والسلامة والبيئة (HSE)" },
      meta:  "Coursera · 2025",
      files: [{ label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/hse-engineering.pdf", type: "pdf" }],
    },
    {
      title: { en: "Workplace Safety and Health Diploma", ar: "دبلوم الصحة والسلامة المهنية" },
      meta:  "2025",
      files: [],
    },
    {
      title: { en: "Project Management Course", ar: "دورة إدارة المشاريع" },
      meta:  "PBT · 2025",
      files: [
        { label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/project-management-en.pdf", type: "pdf", lang: "en" },
        { label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/project-management-ar.pdf", type: "pdf", lang: "ar" },
      ],
    },
    {
      title: { en: "English Language Diploma", ar: "دبلوم اللغة الإنجليزية" },
      meta:  "PBT · 2025",
      files: [{ label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/english-language-diploma.pdf", type: "pdf" }],
    },
    {
      title: { en: "Microsoft Excel", ar: "مايكروسوفت إكسل" },
      meta:  "2025",
      files: [
        { label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/ms-excel-en.pdf", type: "pdf", lang: "en" },
        { label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/ms-excel-ar.pdf", type: "pdf", lang: "ar" },
      ],
    },
    {
      title: { en: "International Computer Driving Licence (ICDL)", ar: "الرخصة الدولية لقيادة الحاسب الآلي (ICDL)" },
      meta:  { en: "Sana'a University · 2024", ar: "جامعة صنعاء · 2024" },
      files: [{ label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/icdl.jpg", type: "image" }],
    },
    {
      title: { en: "First Aid Course", ar: "دورة الإسعافات الأولية" },
      meta:  "",
      files: [{ label: { en: "Certificate", ar: "الشهادة" }, file: "assets/certificates/first-aid.jpg", type: "image" }],
    },
  ],

  /* ---------- 8. PROJECTS ----------
     cat   : automation | apps | devops   (the filter buttons)
     icon  : chip | ball | chart | film | server  (used when there is no image)
     img   : base name of the card photo in assets/projects/ — needs four files:
             <img>.webp and <img>.png (1200x675), <img>-640.webp and <img>-640.jpg (phones)
     alt   : what the photo shows, for screen readers
     play  : Google Play link, shown as a button
  ---------------------------------- */
  filters: [
    { key: "all",        label: { en: "All",        ar: "الكل" } },
    { key: "automation", label: { en: "Automation", ar: "الأتمتة" } },
    { key: "apps",       label: { en: "Apps",       ar: "التطبيقات" } },
    { key: "devops",     label: { en: "DevOps",     ar: "DevOps" } },
  ],
  projects: [
    {
      cat: "automation", icon: "chip", badge: "2024",
      title: { en: "Remote I/O Module (RIOM) & Protocol Converter", ar: "وحدة الإدخال والإخراج البعيدة (RIOM) ومحوّل البروتوكولات" },
      kind:  { en: "Graduation project · 2024", ar: "مشروع التخرج · 2024" },
      points: [
        { en: "Designed and developed a remote I/O module with a protocol conversion system supporting Modbus, Profibus and EtherNet/IP, to integrate industrial automation systems and enable remote monitoring and control.",
          ar: "تصميم وتطوير وحدة إدخال وإخراج بعيدة مع نظام لتحويل البروتوكولات يدعم Modbus وProfibus وEtherNet/IP، لربط أنظمة الأتمتة الصناعية وإتاحة المراقبة والتحكّم عن بُعد." },
      ],
      tags: ["Modbus", "Profibus", "EtherNet/IP", { en: "Industrial automation", ar: "الأتمتة الصناعية" }, { en: "Embedded", ar: "الأنظمة المدمجة" }],
      files: [
        { label: { en: "Full project report", ar: "تقرير المشروع الكامل" },
          file: "assets/certificates/riom-graduation-project.pdf", type: "pdf" },
      ],
    },
    {
      cat: "apps", icon: "ball", badge: "Google Play", img: "golazo",
      alt:   { en: "GOLAZO! app screens: live scores and a match timeline", ar: "شاشات تطبيق GOLAZO!: النتائج المباشرة والجدول الزمني للمباراة" },
      title: { en: "GOLAZO! — Live Football Scores App", ar: "‏GOLAZO!‎ — تطبيق نتائج كرة القدم المباشرة" },
      kind:  { en: "Live on Google Play", ar: "منشور على Google Play" },
      play:  "https://play.google.com/store/apps/details?id=com.golazo.wc2026",
      points: [
        { en: "Android app for live football scores, match data and league standings across 90+ competitions, with regular releases on Google Play.",
          ar: "تطبيق أندرويد لنتائج كرة القدم المباشرة وبيانات المباريات وجداول ترتيب الدوريات في أكثر من 90 بطولة، مع إصدارات منتظمة على Google Play." },
        { en: "Built with React Native (Expo) and a TypeScript/Express API with Redis, hosted on a self-managed server.",
          ar: "مبني بـ React Native (Expo) وواجهة برمجية بـ TypeScript/Express مع Redis، ومستضاف على خادم أديره بنفسي." },
      ],
      tags: ["React Native", "Expo", "TypeScript", "Express", "Redis"],
    },
    {
      cat: "apps", icon: "chart", badge: "Google Play", img: "trading-index",
      alt:   { en: "Trading Index app screens: next high-impact event and the economic calendar", ar: "شاشات تطبيق Trading Index: الحدث القادم الأعلى تأثيراً والتقويم الاقتصادي" },
      title: { en: "Trading Index — Economic Calendar App", ar: "‏Trading Index — تطبيق التقويم الاقتصادي" },
      kind:  { en: "Live on Google Play", ar: "منشور على Google Play" },
      play:  "https://play.google.com/store/apps/details?id=com.tradingindex.app",
      points: [
        { en: "Android app for crypto traders that ranks upcoming economic events by expected market impact and sends push notifications before they happen, in nine languages including Arabic (right-to-left).",
          ar: "تطبيق أندرويد لمتداولي العملات الرقمية يرتّب الأحداث الاقتصادية القادمة حسب تأثيرها المتوقّع على السوق ويرسل إشعارات قبل وقوعها، بتسع لغات منها العربية (من اليمين إلى اليسار)." },
        { en: "Built with React Native, TypeScript and Redis, with LLM-based summarization and translation in the content pipeline.",
          ar: "مبني بـ React Native وTypeScript وRedis، مع تلخيص وترجمة بنماذج اللغة الكبيرة (LLM) ضمن مسار معالجة المحتوى." },
      ],
      tags: ["React Native", "TypeScript", "Redis", "LLM", "i18n / RTL"],
    },
    {
      cat: "apps", icon: "film", badge: "Google Play", img: "brieflix",
      alt:   { en: "Brieflix app screens: trending titles and a release-day reminder", ar: "شاشات تطبيق Brieflix: العناوين الرائجة وتذكير بيوم الإصدار" },
      title: { en: "Brieflix — Movie & TV Release App", ar: "‏Brieflix — تطبيق إصدارات الأفلام والمسلسلات" },
      kind:  { en: "Live on Google Play", ar: "منشور على Google Play" },
      play:  "https://play.google.com/store/apps/details?id=com.brieflix.app",
      points: [
        { en: "Android app that keeps users up to date on movie and TV releases, in English, Arabic and Spanish.",
          ar: "تطبيق أندرويد يُبقي المستخدمين على اطّلاع بإصدارات الأفلام والمسلسلات، بالإنجليزية والعربية والإسبانية." },
        { en: "Built with React Native (Expo) and a Node.js/Express API with Redis caching, plus an automated pipeline that publishes trailer clips to social media.",
          ar: "مبني بـ React Native (Expo) وواجهة برمجية بـ Node.js/Express مع تخزين مؤقت عبر Redis، إضافة إلى مسار آلي ينشر مقاطع الإعلانات الترويجية على وسائل التواصل الاجتماعي." },
      ],
      tags: ["React Native", "Expo", "Node.js", "Express", "Redis"],
    },
    {
      cat: "devops", icon: "server", badge: { en: "Infrastructure", ar: "بنية تحتية" },
      title: { en: "Self-Managed Production Server & DevOps", ar: "خادم إنتاج ذاتي الإدارة وDevOps" },
      kind:  { en: "Runs all three apps", ar: "يشغّل التطبيقات الثلاثة" },
      points: [
        { en: "Provisioned and secured an Ubuntu server that runs all three apps in Docker containers, with automatic HTTPS, monitoring and nightly offsite backups.",
          ar: "تجهيز وتأمين خادم Ubuntu يشغّل التطبيقات الثلاثة في حاويات Docker، مع HTTPS تلقائي ومراقبة ونسخ احتياطي ليلي خارجي." },
        { en: "Moved the live product from a usage-priced platform to a fixed-cost server with no downtime.",
          ar: "نقل المنتج العامل من منصة تُحاسَب على الاستخدام إلى خادم بتكلفة ثابتة دون أي انقطاع." },
      ],
      tags: ["Ubuntu", "Docker", "HTTPS", { en: "Monitoring", ar: "المراقبة" }, { en: "Backups", ar: "النسخ الاحتياطي" }],
    },
  ],

  /* ---------- 9. DOCUMENTS ----------
     primaryFor: "en" | "ar" → the CV that the header "CV" button and the hero
                 "Download CV" button use in that language (its card is listed first)
     lang: "en" | "ar" → show the card only in that language (optional)
  ------------------------------------------------------------------ */
  documents: [
    {
      title: { en: "Curriculum Vitae — English", ar: "السيرة الذاتية — بالإنجليزية" },
      desc:  { en: "Full CV in English: professional summary, skills, experience, projects, education and certifications.",
               ar: "السيرة الذاتية كاملة باللغة الإنجليزية: الملخص المهني والمهارات والخبرات والمشاريع والتعليم والشهادات." },
      file:  "assets/docs/Gehad_Alshabi_CV_EN.pdf",
      primaryFor: "en",
    },
    {
      title: { en: "Curriculum Vitae — Arabic", ar: "السيرة الذاتية — بالعربية" },
      desc:  { en: "Full CV in Arabic: the same content as the English edition.",
               ar: "السيرة الذاتية كاملة باللغة العربية: الملخص المهني والمهارات والخبرات والمشاريع والتعليم والشهادات." },
      file:  "assets/docs/Gehad_Alshabi_CV_AR.pdf",
      lang:  "ar",          // offered on the Arabic site, next to the English CV
      primaryFor: "ar",
    },
  ],

  /* ---------- 10. SEO ---------- */
  seo: {
    siteUrl: "https://gehadalshabi.jeemdev.net",
    title: {
      en: "Gehad Fatehi Alshabi — Mechatronics & CAD/CAM Engineer | Industrial Automation",
      ar: "جهاد فتحي الشعبي — مهندس ميكاترونكس وCAD/CAM | الأتمتة الصناعية",
    },
    description: {
      en: "Mechatronics & CAD/CAM Engineer in Riyadh. Industrial automation, control panels, CNC fiber laser, SolidWorks and AutoCAD, plus three Android apps on Google Play.",
      ar: "مهندس ميكاترونكس وCAD/CAM في الرياض. الأتمتة الصناعية ولوحات التحكّم والقص بالفايبر ليزر CNC وSolidWorks وAutoCAD، إضافة إلى ثلاثة تطبيقات أندرويد على Google Play.",
    },
  },
};
