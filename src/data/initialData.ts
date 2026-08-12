import { SpintoData } from '../types';

export const INITIAL_SPINTO_DATA: SpintoData = {
  rooms: [
    // Private Rooms
    {
      id: "ROOM-L1",
      name: "Lecture Room (كراسي بمسند)",
      type: "event_space",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
      capacity: 30,
      hourlyPrice: 350,
      dailyPrice: 2400,
      features: ["WIFI مجاني", "تكييف AC", "White board", "كراسي بمسند مريحة للتدريب"],
      description: "قاعة محاضرات واسعة مجهزة بكراسي ذراع ومسند للكتابة، مثالية للكورسات والدورات التدريبية.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-L2",
      name: "Lecture Room (كراسي بدون مسند)",
      type: "event_space",
      image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1200&q=80",
      capacity: 35,
      hourlyPrice: 300,
      dailyPrice: 2100,
      features: ["WIFI مجاني", "تكييف AC", "White board", "مرونة عالية في تنظيم المقاعد"],
      description: "قاعة محاضرة مرنة تتسع لأعداد كبيرة مناسبة للشروحات والمحاضرات النظرية.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-L3",
      name: "Lecture Room (كراسي Freelancer)",
      type: "event_space",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      capacity: 25,
      hourlyPrice: 320,
      dailyPrice: 2200,
      features: ["WIFI مجاني", "تكييف AC", "White board", "مقاعد مريحة للعمل الحر والعمل الممتد"],
      description: "قاعة محاضرة بتنسيق مريح ومخصص للمستقلين والمطوّرين.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-U1",
      name: "U Shape Room (كراسي بمسند)",
      type: "meeting_room",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      capacity: 20,
      hourlyPrice: 400,
      dailyPrice: 2800,
      features: ["WIFI مجاني", "تكييف AC", "White board", "تنسيق U-Shape متميز للورش والنقاش"],
      description: "تنسيق حرف U يتيح تفاعلاً ممتازاً بين المحاضر والحضور مع كراسي بمسند.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-U2",
      name: "U Shape Room (كراسي بدون مسند)",
      type: "meeting_room",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
      capacity: 20,
      hourlyPrice: 350,
      dailyPrice: 2500,
      features: ["WIFI مجاني", "تكييف AC", "White board", "حريّة في الحركة والجلوس"],
      description: "قاعة U-Shape قياسية لورش العمل واجتماعات فرق التخطيط.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-U3",
      name: "U Shape Room (كراسي Freelancer)",
      type: "meeting_room",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      capacity: 18,
      hourlyPrice: 380,
      dailyPrice: 2600,
      features: ["WIFI مجاني", "تكييف AC", "White board", "مقاعد أرغونومية للعمل والاجتماعات الطويلة"],
      description: "قاعة U-Shape مخصصة للمستقلين وأصحاب المشاريع والفرق البرمجية.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-M1",
      name: "Meeting Room (كراسي بدون مسند)",
      type: "meeting_room",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
      capacity: 12,
      hourlyPrice: 280,
      dailyPrice: 1900,
      features: ["WIFI مجاني", "تكييف AC", "White board", "طاولة اجتماعات فاخرة"],
      description: "غرفة اجتماعات أنيقة ومغلقة لعقد اجتماعات الفرق والعملاء.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-M2",
      name: "Meeting Room (كراسي Freelancer)",
      type: "meeting_room",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      capacity: 10,
      hourlyPrice: 300,
      dailyPrice: 2000,
      features: ["WIFI مجاني", "تكييف AC", "White board", "مقاعد مريحة متحركة"],
      description: "غرفة اجتماعات حديثة مجهزة للعمل التشاركي والمستقلين.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-LAB1",
      name: "Lab Room (كراسي بدون مسند)",
      type: "event_space",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      capacity: 15,
      hourlyPrice: 400,
      dailyPrice: 2800,
      features: ["WIFI مجاني", "تكييف AC", "White board", "تجهيزات أجهزة ومعامل تقنية"],
      description: "معمل تقني وتطبيقي مجهز بالكامل لورش البرمجة والتصميم والتطبيق العملي.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-LAB2",
      name: "Lab Room (كراسي Freelancer)",
      type: "event_space",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      capacity: 15,
      hourlyPrice: 420,
      dailyPrice: 2900,
      features: ["WIFI مجاني", "تكييف AC", "White board", "مقاعد عمل متخصصة ومقابس كهرباء متعددة"],
      description: "معمل تفاعلي ومخصص للورش التدريبية التقنية المتقدمة.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-WS1",
      name: "Work Shop Room (كراسي بدون مسند)",
      type: "event_space",
      image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1200&q=80",
      capacity: 25,
      hourlyPrice: 350,
      dailyPrice: 2400,
      features: ["WIFI مجاني", "تكييف AC", "White board", "طاولات عمل واسعة للأنشطة التفاعلية"],
      description: "مساحة ورش عمل مجهزة بالكامل للأنشطة اليدوية، التفاعلية والتطبيقات الجماعية.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-PO1",
      name: "Private Office Room",
      type: "private_office",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      capacity: 6,
      hourlyPrice: 350,
      dailyPrice: 2500,
      features: ["WIFI مجاني", "تكييف AC", "مكتب خاص مغلق ومستقل", "خصوصية كاملة مع مفتاح خاص"],
      description: "مكتب خاص ومستقل للشركات الناشئة والفرق الصغيرة بخصوصية وهدوء تام.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-TW1",
      name: "Team Work Room",
      type: "private_office",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      capacity: 8,
      hourlyPrice: 400,
      dailyPrice: 2800,
      features: ["WIFI مجاني", "تكييف AC", "White board", "طاولة عمل جماعية محفزة"],
      description: "غرفة عمل جماعي مخصصة لفرق العمل والمشاريع التي تتطلب تعاوناً مستمراً.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-POD1",
      name: "Podcast & Audio Studio Pro (استوديو بودكاست احترافي)",
      type: "podcast_studio",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
      capacity: 4,
      hourlyPrice: 450,
      dailyPrice: 3200,
      features: ["عزل صوتي 100%", "4 مايكات Rode PodMic", "ميكسر صوتي RodeCaster Pro", "إضاءة Ring Light وكاميرات 4K"],
      description: "استوديو بودكاست وصوت احترافي مجهز بأعلى التقنيات لتسجيل البرامج والبودكاست والتعليق الصوتي.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-EXEC1",
      name: "Executive VIP Suite (الجناح التنفيذي)",
      type: "executive_suite",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
      capacity: 10,
      hourlyPrice: 650,
      dailyPrice: 4500,
      features: ["مكتب جلد فخم", "صالة استقبال خاصة", "شاشة 65 بوصة 4K", "مساعد شخصي وضيافة مفتوحة"],
      description: "جناح تنفيذي راقٍ لإدارة الشركات والاجتماعات رفيعة المستوى مع ضيافة استثنائية.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-BOOTH1",
      name: "Acoustic Quiet Phone Booth (كابينة المكالمات الفردية)",
      type: "quiet_booth",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
      capacity: 1,
      hourlyPrice: 120,
      dailyPrice: 800,
      features: ["كابينة معزولة تماماً للصوت", "إضاءة هادئة", "مقبس شحن سريع USB-C", "تهوية مستقلة"],
      description: "كابينة فردية مخصصة للمكالمات الهامة والمقابلات عبر الزوم والعمل الفردي بتركيز هادئ.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-CREATIVE1",
      name: "Brainstorming Creative Lounge (صالة العصف الذهني)",
      type: "creative_lounge",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      capacity: 12,
      hourlyPrice: 380,
      dailyPrice: 2600,
      features: ["بين باج ومقاعد مريحة", "سبورة ذكية وشاشة تفاعلية", "أدوات ورقية ورسم", "إضاءة دافئة ملهمة"],
      description: "مساحة غير تقليدية مخصصة لفرق التسويق والتصميم لجلسات العصف الذهني وابتكار الأفكار.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-GAME1",
      name: "Breakout & Gaming Lounge (غرفة الاستراحة والترفيه)",
      type: "gaming_relax_room",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
      capacity: 8,
      hourlyPrice: 250,
      dailyPrice: 1800,
      features: ["PlayStation 5 وشاشة OLED 4K", "طاولة بينج بونج وبلايستيشن", "ركن مشروبات وقهوة", "موسيقى هادئة"],
      description: "غرفة مخصصة للاستراحة وتفريغ الطاقات وتجديد النشاط لفرق العمل أثناء أيام العمل الطويلة.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-CHROMA1",
      name: "Green Screen & Chroma Video Studio (استوديو الكروما والإنتاج)",
      type: "green_screen_studio",
      image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=80",
      capacity: 6,
      hourlyPrice: 500,
      dailyPrice: 3600,
      features: ["خلفية كروما خضراء احترافية", "إضاءات إوديو وسوفت بوكس كاملة", "ستاندات وميكروفونات لاسلكية", "غرفة مونتاج جانبية"],
      description: "استوديو تصوير سينمائي ومحتوى فيديو مجهز بالكامل للإنتاج وصناع المحتوى.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-ROOF1",
      name: "Outdoor Terrace Workspace (مساحة العمل الخارجية بالتراس)",
      type: "outdoor_terrace_workspace",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
      capacity: 25,
      hourlyPrice: 220,
      dailyPrice: 1500,
      features: ["جلسات خارجية مريحة في الهواء الطلق", "إنترنت فائق السرعة خارجي", "ركن قهوة وعصائر", "إضاءة ليلية ساحرة"],
      description: "مساحة عمل مفتوحة في التراس والرووف لعشاق العمل في الهواء الطلق والأجواء المتجددة.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-TRAIN1",
      name: "Interactive Training Hall (قاعة التدريب الكبرى)",
      type: "training_hall",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
      capacity: 45,
      hourlyPrice: 550,
      dailyPrice: 3800,
      features: ["بروجيكتور 4K عالي الدقة", "نظام صوتي مكبر وشبكة مايكات", "منصة محاضر مجهزة", "كراسي مريحة بمسند طعام"],
      description: "قاعة تدريب وتأهيل ضخمة مجهزة لاستيعاب أعداد كبيرة من الطلاب والمشاركين في الدورات.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-DESK1",
      name: "Shared Coworking Open Space (مساحة العمل المشتركة المفتوحة)",
      type: "shared_desk",
      image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=1200&q=80",
      capacity: 50,
      hourlyPrice: 60,
      dailyPrice: 350,
      features: ["مكاتب أرغونومية واسعة", "فيشات كهرباء ومنافذ شحن لكل مكتب", "إنترنت ألياف ضوئية متصل", "قهوة ومشروبات ذاتية"],
      description: "المساحة المفتوحة الرئيسية للعمل المستقل والأفراد مع جو حماسي وتواصل فعال بين المستقلين.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-DYS",
      name: "Draw Your Shape",
      type: "event_space",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
      capacity: 20,
      hourlyPrice: 450,
      dailyPrice: 3000,
      features: ["WIFI مجاني", "تكييف AC", "White board", "ترتيب مرن بالكامل حسب اختيارك"],
      description: "مساحة مبتكرة قابلة لإعادة التشكيل بالكامل حسب رغبة العميل وطبيعة الفعالية.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },

    // Shared Spaces
    {
      id: "ROOM-SS-STUD",
      name: "Shared silent area (students)",
      type: "shared_desk",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      capacity: 40,
      hourlyPrice: 30,
      dailyPrice: 180,
      features: ["WIFI مجاني", "تكييف AC", "بيئة هادئة جداً للمذاكرة", "إضاءة صحية ومنافذ كهرباء"],
      description: "منطقة المذاكرة الصامتة المخصصة للطلاب للمذاكرة والتركيز الشديد.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-SS-FREE",
      name: "Shared silent area (Freelancers)",
      type: "shared_desk",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      capacity: 30,
      hourlyPrice: 40,
      dailyPrice: 220,
      features: ["WIFI مجاني", "تكييف AC", "مساحة صامتة للإنتاجية والعمل الحر"],
      description: "مساحة عمل مشتركة صامتة ومريحة للمستقلين للتركيز الكامل على مشاريعهم.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "ROOM-SS-SPEAK",
      name: "Shared Speaking area (Freelancers)",
      type: "shared_desk",
      image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
      capacity: 25,
      hourlyPrice: 45,
      dailyPrice: 250,
      features: ["WIFI مجاني", "تكييف AC", "مسموح بالتحدث والتواصل النقاشي"],
      description: "مساحة عمل تفاعلية تسمح بالمكالمات والاجتماعات الخفيفة والتواصل بين المستقلين.",
      status: "available",
      updatedAt: "2026-08-10T01:00:00Z"
    }
  ],

  services: [
    // Additional Services
    {
      id: "SERV-WIFI",
      name: "WIFI (Free for All Services)",
      category: "tech",
      icon: "Wifi",
      price: 0,
      billingType: "free",
      description: "إنترنت فايبر فائق السرعة مجاني لجميع العملاء والمستفيدين من خدمات SPINTO.",
      includedInPackages: true,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-AC",
      name: "AC (Free for All Services)",
      category: "tech",
      icon: "Sparkles",
      price: 0,
      billingType: "free",
      description: "تكييف مركزي متطور مجاني متاح في جميع القاعات والمساحات المشتركة.",
      includedInPackages: true,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-COPY",
      name: "Copy (تصوير مستندات)",
      category: "admin",
      icon: "Printer",
      price: 2,
      billingType: "per_use",
      description: "خدمة تصوير المستندات والأوراق بسرعة ودقة عالية.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-PRINT",
      name: "Print (طباعة ورق)",
      category: "admin",
      icon: "Printer",
      price: 3,
      billingType: "per_use",
      description: "طباعة أوراق ووثائق ملونة وأبيض وأسود عالي الجودة.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-SMARTSCREEN",
      name: "Smart Screen (شاشة ذكية)",
      category: "tech",
      icon: "Tv",
      price: 100,
      billingType: "hourly",
      description: "شاشة عرض تفاعلية ذكية للتقديم والشروحات.",
      includedInPackages: true,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-BUFFET",
      name: "Buffet (بوفيه ضيافة ومشروبات)",
      category: "hospitality",
      icon: "Coffee",
      price: 50,
      billingType: "per_use",
      description: "بوفيه متكامل للمشروبات الساخنة والباردة والوجبات الخفيفة.",
      includedInPackages: true,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-RINGLIGHT",
      name: "Ring light (إضاءة رينج لايت)",
      category: "tech",
      icon: "Sparkles",
      price: 50,
      billingType: "per_use",
      description: "إضاءة Ring light احترافية للتصوير وصناعة المحتوى والاجتماعات.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-TRIPOD",
      name: "Tripod (حامل كاميرا وتليفون)",
      category: "tech",
      icon: "Video",
      price: 30,
      billingType: "per_use",
      description: "حامل ثلاثي الأرجل للتصوير والبث المباشر.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-LED",
      name: "Led (Blue - Purple)",
      category: "tech",
      icon: "Sparkles",
      price: 40,
      billingType: "per_use",
      description: "إضاءة LED استوديو أزرق وبنفسجي مخصصة للتصوير والخلفيات.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-PC",
      name: "PC (Computer)",
      category: "tech",
      icon: "Laptop",
      price: 80,
      billingType: "hourly",
      description: "جهاز كمبيوتر مكتبي بمواصفات عالية للعمل والبرمجة والتصميم.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },

    // Virtual Services: Consulting
    {
      id: "SERV-CONSULT-LEGAL",
      name: "Consulting - Legal (استشارات قانونية)",
      category: "perks",
      icon: "Briefcase",
      price: 800,
      billingType: "per_use",
      description: "استشارات وتأسيس شركات وعقود قانونية متخصصة مع مستشارين قانونيين.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-CONSULT-FIN",
      name: "Consulting - Financial (استشارات مالية)",
      category: "perks",
      icon: "Briefcase",
      price: 800,
      billingType: "per_use",
      description: "تخطيط مالي وهيكلة ميزانيات وضبط محاسبي للشركات والناشئة.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-CONSULT-MGMT",
      name: "Consulting - Management (استشارات إدارية)",
      category: "perks",
      icon: "Briefcase",
      price: 800,
      billingType: "per_use",
      description: "استشارات إدارة أعمال وتطوير التشغيل والنمو المؤسسي.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },

    // Virtual Services: Stores & Printing / Woodwork / Metalwork
    {
      id: "SERV-PRINT-STORE",
      name: "Printing Store (Flyers, ID's, Cards, Stickers, Notebooks, Banners, Keychain...)",
      category: "admin",
      icon: "Printer",
      price: 150,
      billingType: "per_use",
      description: "طباعة منتجات دعاية وإعلان: فلايرز، كارنيهات ID، كروت شخصية، استيكرات، أقلام، نوت بوك، بروشور، بانرات، كوسترات، تذاكر، حظاظات، وميداليات.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-WOODWORK",
      name: "Woodwork Store (Notebooks, Coasters, Keychain, Mobile Holder)",
      category: "perks",
      icon: "Sparkles",
      price: 120,
      billingType: "per_use",
      description: "تصنيع وطباعة خشبية مخصصة: نوت بوك خشب، كوسترات، ميداليات خشبية، وحوامل موبايل خشب.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-METALWORK",
      name: "Metalwork Store (Keychain & Custom Metal Products)",
      category: "perks",
      icon: "Sparkles",
      price: 100,
      billingType: "per_use",
      description: "تصنيع ميداليات ومنتجات معدنية مخصصة بشعار شركتك.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },

    // Courses
    {
      id: "SERV-COURSE-KIDS",
      name: "Kids Courses (دورات تدريبية للأطفال)",
      category: "events",
      icon: "UserCheck",
      price: 600,
      billingType: "monthly",
      description: "كورس تدريبي مخصص للأطفال في مجالات المهارات، الرسم، والبرمجة واللغات.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-COURSE-ADULTS",
      name: "Adult Courses (دورات تدريبية للكبار)",
      category: "events",
      icon: "UserCheck",
      price: 1200,
      billingType: "monthly",
      description: "دورات متخصصة للكبار وتطوير المهارات والتطوير المهني.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "SERV-COURSE-BIZ",
      name: "Business Courses (دورات وورش إدارة الأعمال)",
      category: "events",
      icon: "Briefcase",
      price: 1500,
      billingType: "monthly",
      description: "دورات متقدمة في المبيعات، التسويق، الإدارة، وقيادة الشركات الناشئة.",
      includedInPackages: false,
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    }
  ],

  virtualOffices: [
    {
      id: "VO-STD",
      name: "Standard Package (الباقة القياسية للمكتب الافتراضي)",
      monthlyPrice: 1500,
      yearlyPrice: 15000,
      badge: "الباقة الرسمية ⭐",
      features: [
        "عنوان تجاري فاخر ورسمي للشركة معتمد في SprintO",
        "تراخيص السجل التجاري والبطاقة الضريبية",
        "استلام المراسلات البريدية والطرود وحفظها",
        "إشعار فور وصول بريد عبر الواتساب والإيميل",
        "ساعات استخدام مجانية لغرف الاجتماعات شهرياً",
        "خصم 20% على باقي خدمات ومعارض SprintO"
      ],
      status: "active",
      isPopular: true,
      updatedAt: "2026-08-10T01:00:00Z"
    }
  ],

  courses: [
    {
      id: "CRS-ENT-101",
      title: "دورة ريادة الأعمال وتطوير الشركات الناشئة (Entrepreneurship Masterclass)",
      instructor: "د. أحمد سامي - استشاري تطوير الأعمال",
      category: "business",
      price: 1800,
      duration: "16 ساعة (4 ورش تفاعلية)",
      startDate: "2026-08-25",
      maxSeats: 20,
      features: [
        "إعداد دراسات الجدوى ونموذج العمل التجاري BMC",
        "مهارات العرض والتقديم أمام المستثمرين Pitching",
        "جلسات كوتشينغ واستشارات فردية لكل مشروع",
        "شهادة إتمام معتمدة من SprintO CoWorking"
      ],
      description: "دورة مكثفة موجهة لأصحاب المشاريع والشركات الناشئة لبناء هيكل عمل قوي والوصول للاستثمار.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
      status: "upcoming",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "CRS-MKT-202",
      title: "ورشة التسويق الرقمي وإعلانات السوشيال ميديا (Digital Ads Bootcamp)",
      instructor: "أ. مروان شريف - خبير التسويق الرقمي",
      category: "marketing",
      price: 1500,
      duration: "12 ساعة (3 ورش عملية)",
      startDate: "2026-09-01",
      maxSeats: 15,
      features: [
        "إنشاء وإدارة حملات Meta & Google Ads",
        "تحليل البيانات واستهداف الشريحة العالية",
        "تكتيكات كتابة المحتوى والتسويق بالمحتوى",
        "تطبيقات عملية على مشاريع الحضور الحقيقية"
      ],
      description: "ورشة عمل تطبيقية 100% لإطلاق أضخم الحملات الإعلانية وتحقيق أعلى عائد استثمار.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      status: "upcoming",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "CRS-POD-303",
      title: "دورة صناعة البودكاست والمحتوى الصوتي (Podcast Creation & Audio)",
      instructor: "أ. هاني يوسف - مخرج وصانع محتوى",
      category: "tech",
      price: 1200,
      duration: "8 ساعات (في استوديو SprintO)",
      startDate: "2026-08-20",
      maxSeats: 10,
      features: [
        "التدريب على ميكروفونات أجهزة Rodeo المتقدمة",
        "الإخراج الصوتي والمونتاج والهندسة الصوتية",
        "النشر على Spotify و Apple Podcasts و YouTube",
        "تجهيز هويات البرامج الصوتية وتسجيل حلقة كاملة"
      ],
      description: "تدريب عملي داخل استوديو البودكاست المجهز في SprintO لإنتاج أول حلقة لك احترافياً.",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800",
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    }
  ],

  virtualServices: [
    {
      id: "VS-LEGAL-01",
      name: "استشارات وتأسيس السجل التجاري والبطاقة الضريبية",
      category: "legal",
      price: 3500,
      billingType: "per_project",
      features: [
        "مراجعة كافة أوراق الشركة القانونية",
        "استخراج السجل التجاري والبطاقة الضريبية بإنهاء الموظفين",
        "تقديم الاستشارات القانونية المستمرة للمؤسسة"
      ],
      description: "خدمة افتراضية كاملة لتأسيس وإطلاق شركتك رسمياً دون الحاجة لزيارة مقرات حكومية.",
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "VS-REC-02",
      name: "المساعد الافتراضي والرد الهاتفي باسم الشركة (Virtual Receptionist)",
      category: "call_center",
      price: 800,
      billingType: "monthly",
      features: [
        "توفير خط أرضي خاص برقم ثابت باسم شركتك",
        "رد احترافي من موظفي الاستقبال بسكريبت مخصص",
        "تحويل المكالمات الهامة فوراً إلى جوالك وإرسال ملخص بالواتساب"
      ],
      description: "إدارة الاتصالات الواردة لشركتك بأعلى درجات الاحترافية لترسيخ انطباع قوي لدى عملائك.",
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "VS-ACCT-03",
      name: "إدارة الحسابات والإقرارات الضريبية الشهرية (Virtual Accounting)",
      category: "accounting",
      price: 1200,
      billingType: "monthly",
      features: [
        "إمساك الدفاتر المحاسبية وإعداد القوائم المالية",
        "تقديم الإقرارات الضريبية والفاتورة الإلكترونية",
        "متابعة خبير محاسبي معتمد لشركتك"
      ],
      description: "إدارة كافة الشؤون المالية والضريبية أونلاين وبشكل صحي معتمد قانونياً.",
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    },
    {
      id: "VS-IT-04",
      name: "إعداد البريد المؤسسي واستضافة السحابة (IT & Cloud Setup)",
      category: "it_support",
      price: 600,
      billingType: "monthly",
      features: [
        "حسابات Google Workspace أو Microsoft 365 بإيميل الشركة",
        "حماية وتأمين البيانات والنسخ الاحتياطي السحابي",
        "دعم فني وتطوير برجمي 24/7"
      ],
      description: "ربط شركتك ببنية تحتية سحابية متكاملة لربط كافة الموظفين بأمان.",
      status: "active",
      updatedAt: "2026-08-10T01:00:00Z"
    }
  ],

  events: [
    {
      id: "EVT-2026-01",
      title: "ملتقى رواد الأعمال والشركات الناشئة (Startup Networking Day)",
      date: "2026-07-15",
      location: "قاعة المحاضرات الرئيسية (Lecture Room L1)",
      category: "شبكات وتواصل",
      organizer: "فريق SprintO CoWorking",
      attendeesCount: 65,
      description: "لقاء تفاعلي ضخم جمع أكثر من 65 من مؤسسي الشركات الناشئة والمستثمرين للتبادل الفكري، عرض الأفكار الاستثمارية، وبناء شراكات عمل جديدة.",
      images: [
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200"
      ],
      status: "published",
      updatedAt: "2026-07-16T10:00:00Z"
    },
    {
      id: "EVT-2026-02",
      title: "ورشة عمل تطبيقات الذكاء الاصطناعي في تسريع الأعمال",
      date: "2026-06-20",
      location: "معمل التقنية (Lab Room 1)",
      category: "ورش عمل وتقنية",
      organizer: "م. كريم طارق - خبير الذكاء الاصطناعي",
      attendeesCount: 35,
      description: "ورشة تطبيقية مكثفة حول استخدام أدوات Generative AI وأتمتة المهام اليومية للشركات والمستقلين مع تطبيقيات عملية مباشرة داخل المقر.",
      images: [
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200"
      ],
      status: "published",
      updatedAt: "2026-06-21T12:00:00Z"
    },
    {
      id: "EVT-2026-03",
      title: "احتفالية تدشين استوديو البودكاست وتكريم صناع المحتوى",
      date: "2026-05-10",
      location: "استوديو البودكاست والمنطقة الاجتماعية",
      category: "احتفاليات وصناعة محتوى",
      organizer: "إدارة SprintO",
      attendeesCount: 40,
      description: "فعالية مميزة شهدت افتتاح استوديو البودكاست المجهز بأحدث أجهزة الصوت، بحضور نخبة من صناع المحتوى الصوتي والإعلاميين.",
      images: [
        "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1200"
      ],
      status: "published",
      updatedAt: "2026-05-11T15:00:00Z"
    },
    {
      id: "EVT-2026-04",
      title: "يوم المستقلين المفتوح (Freelancers Open Day & Game Night)",
      date: "2026-04-18",
      location: "المساحة المشتركة والرووف",
      category: "ترفيه وNetworking",
      organizer: "مجتمع المستقلين بـ SprintO",
      attendeesCount: 50,
      description: "يوم ترفيهي مفتوح للمستقلين تضمن فقرات للتعارف، مسابقات ألعاب فيديو وشطرنج، وتقديم ضيافة خاصة لجميع الحضور.",
      images: [
        "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1200"
      ],
      status: "published",
      updatedAt: "2026-04-19T18:00:00Z"
    }
  ],

  users: [
    {
      id: "USR-ADMIN-01",
      name: "يوسف القصاص (المالك والأدمن الرئيسي)",
      email: "yousefelkassass1@gmail.com",
      username: "admin",
      phone: "+20 100 000 0000",
      jobTitle: "مالك ورئيس مجلس إدارة SprintO CoWorking",
      role: "super_admin",
      status: "approved",
      password: "sigma333",
      createdAt: "2026-08-10T00:00:00Z",
      lastLogin: "2026-08-10T04:30:00Z",
      permissions: {
        manageRooms: true,
        manageCourses: true,
        manageServices: true,
        manageVirtualOffices: true,
        manageVirtualServices: true,
        manageEvents: true,
        manageGoogleSheets: true,
        viewClientCatalog: true
      }
    },
    {
      id: "USR-EMP-01",
      name: "محمد أحمد (مسؤول الاستقبال والحجوزات)",
      email: "m.ahmed@sprinto.eg",
      username: "m.ahmed",
      phone: "+20 111 222 3333",
      jobTitle: "موظف استقبال وعلاقات عامة",
      role: "employee",
      status: "pending_approval",
      password: "emp123456",
      createdAt: "2026-08-10T03:15:00Z",
      permissions: {
        manageRooms: true,
        manageCourses: false,
        manageServices: true,
        manageVirtualOffices: false,
        manageVirtualServices: false,
        manageEvents: true,
        manageGoogleSheets: false,
        viewClientCatalog: true
      }
    },
    {
      id: "USR-EMP-02",
      name: "سارة حسن (منسقة الكورسات والتدريب)",
      email: "sara.hassan@sprinto.eg",
      username: "sara.hassan",
      phone: "+20 122 333 4444",
      jobTitle: "منسقة الأكاديمية والورش",
      role: "employee",
      status: "pending_approval",
      password: "sara123456",
      createdAt: "2026-08-10T04:10:00Z",
      permissions: {
        manageRooms: false,
        manageCourses: true,
        manageServices: false,
        manageVirtualOffices: false,
        manageVirtualServices: false,
        manageEvents: true,
        manageGoogleSheets: false,
        viewClientCatalog: true
      }
    },
    {
      id: "USR-EMP-03",
      name: "خالد محمود (إدارة الخدمات والمكاتب الافتراضية)",
      email: "khaled.m@sprinto.eg",
      username: "khaled.m",
      phone: "+20 100 555 6666",
      jobTitle: "مدير العمليات والتسجيل",
      role: "employee",
      status: "approved",
      password: "khaled123456",
      createdAt: "2026-08-01T10:00:00Z",
      approvedBy: "yousefelkassass1@gmail.com",
      approvedAt: "2026-08-02T12:00:00Z",
      permissions: {
        manageRooms: true,
        manageCourses: true,
        manageServices: true,
        manageVirtualOffices: true,
        manageVirtualServices: true,
        manageEvents: true,
        manageReviews: true,
        manageGoogleSheets: false,
        viewClientCatalog: true
      }
    }
  ],

  reviews: {
    whatsapp: [
      {
        id: "REV-WA-01",
        title: "تجربة ممتازة في قاعة الاجتماعات VIP",
        clientName: "أحـمـد صـالـح - مؤسس شركة تك",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        date: "2026-08-05",
        featured: true
      },
      {
        id: "REV-WA-02",
        title: "شكر وتقدير لفريق الاستقبال وباقة المكتب الافتراضي",
        clientName: "م. مـحـمـد الـشـريـف",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
        date: "2026-08-08",
        featured: true
      }
    ],
    direct: [
      {
        id: "REV-DIR-01",
        clientName: "د. هبة العلي",
        clientRoleOrCompany: "مدربة استشارات وتطوير ذاتي",
        serviceUsed: "قاعة تدريب وتأهيل",
        rating: 5,
        text: "المكان ممتاز للغاية! التجهيزات الصوتية والبروجيكتور في قاعة التدريب ساعدتني على تقديم دورة تدريبية ناجحة جداً. السرعة في التجاوب والاحترافية من فريق SprintO أكثر من رائعة.",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
        date: "2026-08-09",
        featured: true
      },
      {
        id: "REV-DIR-02",
        clientName: "عمر الفاروق",
        clientRoleOrCompany: "صانع محتوى وبودكاستر",
        serviceUsed: "استوديو البودكاست والصوت",
        rating: 5,
        text: "تسجيل 4 حلقات بودكاست في استوديو سبراينتو كان أسلس تجربة مررت بها! عزل الصوت 100% والميكروفونات احترافية جداً. هعتمد المكان دايماً.",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        date: "2026-08-07",
        featured: true
      },
      {
        id: "REV-DIR-03",
        clientName: "سارة محمود",
        clientRoleOrCompany: "Design Lead @ Studio X",
        serviceUsed: "مساحة عمل مشتركة VIP",
        rating: 5,
        text: "الهدوء والإنترنت السريع جداً والقهوة الممتازة تخليك تخلص شغلك في نص الوقت! النظافة والتعامل راقي جداً.",
        avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
        date: "2026-08-03",
        featured: true
      }
    ]
  },

  passwordResetOTPs: [],

  config: {
    spreadsheetId: "1Spinto_Sheet_2026_Sample_ID",
    webhookUrl: "https://script.google.com/macros/s/AKfycbyqkSct4-VgJuyqnMtiwAZWp7JRKgv98BbUrErrHUo7Np-VotVoH8xmlLkANc94rnd7/exec",
    lastSynced: "2026-08-11T02:50:00Z",
    autoSync: true,
    status: "connected"
  },

  logs: [
    {
      id: "LOG-001",
      timestamp: "2026-08-10T01:40:00Z",
      action: "push",
      status: "success",
      message: "تم تحديث جدول Rooms، Services، VirtualOffices في Google Sheets بنجاح وفق تقسيم SPINTO الجديد.",
      itemsCount: 30
    }
  ],

  branding: {
    logoUrl: "/sprinto-exact-logo.png",
    brandName: "SprintO CoWorking Space",
    slogan: "Start To Achieve - مساحة العمل والمجتمع المبتكر",
    primaryColor: "#7e22ce", // Purple
    secondaryColor: "#eab308", // Yellow Gold
    accentColor: "#3b82f6", // Blue
    surfaceTone: "light",
    fontFamily: "cairo",
    borderRadius: "xl",
    headerBg: "white",
    sidebarBg: "dark",
    showAnnouncementBanner: false,
    announcementText: "",
    phoneNumber: "01000000000",
    whatsappNumber: "201000000000",
    locationAddress: "القاهرة / الجيزة - مساحة SprintO الرئيسية",
    updatedAt: "2026-08-11T03:30:00Z"
  }
};
