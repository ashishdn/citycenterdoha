import type { Language } from '../utils/directory';

export const TRANSLATIONS = {
  en: {
    brandName: 'City Center Doha',
    brandArabicSub: 'سيتي سنتر الدوحة',
    nav: {
      shops: 'Shops',
      dining: 'Dining',
      entertainment: 'Entertainment',
      services: 'Services',
      stay: 'Stay',
      contact: 'Contact',
    },
    controls: {
      contactCta: 'Contact Us',
      darkMode: 'Switch to dark theme',
      lightMode: 'Switch to light theme',
      switchToArabic: 'العربية',
      switchToEnglish: 'EN',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    statusBar: {
      nowOpen: 'Now Open',
      closedNow: 'Opens 10:00 AM',
      scheduleLabel: 'Saturday – Friday · From 10:00 AM',
      mapCta: 'Interactive Mall Map',
      aboutCta: 'About City Center',
      zonesCta: 'Explore 6 Mall Zones',
    },
    hero: {
      eyebrow: 'West Bay · Doha, Qatar · Since 2001',
      title: 'The Landmark of Doha Retail & Hospitality',
      subtitle:
        'Five sunlit levels uniting over 260 international boutiques, artisanal Arabic perfumery, 38+ dining rooms, and direct skybridge access to four five-star West Bay hotels.',
      primaryCta: 'Explore Directory',
      secondaryCta: 'Mall Floor Map',
      metrics: [
        { value: '260+', label: 'Boutiques & Flagships' },
        { value: '38+', label: 'Restaurants & Cafés' },
        { value: '5', label: 'Interconnected Levels' },
        { value: '4', label: 'Direct 5-Star Hotels' },
      ],
    },
    pillars: {
      sectionTitle: 'Curated Experiences Across Five Levels',
      sectionSubtitle:
        'Designed for effortless movement from morning specialty coffee to twilight cinema and private valet departure.',
      items: [
        {
          id: 'shops',
          index: '01',
          title: 'Fashion & Oud Perfumery',
          description:
            'International flagship apparel paired with heritage Gulf oud houses, fine cosmetics, and contemporary leather ateliers.',
          cta: 'Browse Retail',
          category: 'fashion' as const,
        },
        {
          id: 'dining',
          index: '02',
          title: 'Atrium Dining & Cafés',
          description:
            'Sunlit conservatory cafés, patisseries, and full-service international dining terraces overlooking the central plaza.',
          cta: 'Explore Dining',
          category: 'dining' as const,
        },
        {
          id: 'entertainment',
          index: '03',
          title: 'Cinema & Family Leisure',
          description:
            '14 Dolby Atmos screens with private VIP recliner lounges alongside dedicated indoor family entertainment arenas.',
          cta: 'Explore Entertainment',
          category: 'entertainment' as const,
        },
      ],
    },
    zones: {
      eyebrow: 'Signature Mall Districts',
      title: 'Six Iconic Wings Under One Skyline',
      subtitle:
        'Explore the distinctive districts featured across City Center Doha — from Soho Square dining to the 22K Golden Souq and DECC Metro Bridge.',
      filterZoneCta: 'Explore Wing',
      officialSiteCta: 'Official Page',
    },
    aboutBanner: {
      eyebrow: 'About City Center Doha',
      title: 'City Center Doha Is More Than a Shopping Center',
      body: 'Located in the heart of Doha’s premier business district of DECC and West Bay, City Center Doha welcomes guests with five levels of international fashion, kid-friendly play arenas, a 14-screen cinema complex, 38+ dining venues, and direct air-conditioned access to Doha Metro and luxury five-star hotels.',
      ctaMap: 'Open Interactive Floor Map',
      ctaDirections: 'Get Directions',
    },
    mallMap: {
      eyebrow: 'Interactive Wayfinding',
      title: 'Explore Levels, Entrances & Gates',
      subtitle:
        'Select any floor to preview its signature wings, anchor stores, and nearest parking or Metro Bridge access.',
      floorVenuesHeading: 'Key Venues on This Level',
      officialSitumLink: 'Open Live Google Maps Route',
      exploreLevelCta: 'Browse This Level in Directory',
    },
    directory: {
      title: 'Mall Directory',
      subtitle:
        'Search across boutiques, perfumery, dining venues, and entertainment by name, category, or level.',
      searchPlaceholder: 'Search stores, cafés, cinema (e.g. Sephora, Patchi, Cinema)...',
      searchLabel: 'Search mall directory',
      floorLabel: 'Level',
      allFloors: 'All Levels',
      categories: {
        all: 'All Venues',
        fashion: 'Fashion',
        beauty: 'Beauty & Oud',
        department: 'Department & Home',
        dining: 'Dining & Cafés',
        entertainment: 'Entertainment',
      },
      resultsCount: (n: number) => `${n} ${n === 1 ? 'venue' : 'venues'} shown`,
      clearFilters: 'Reset filters',
      emptyTitle: 'No venues match your current search',
      emptyBody: 'Try clearing the level filter or searching with a broader brand or category keyword.',
      viewDetails: 'Venue details',
      modal: {
        level: 'Level',
        wing: 'Location Wing',
        parking: 'Nearest Parking & Gate',
        hours: 'Operating Hours',
        telephone: 'Direct Line',
        savePlan: 'Save to Visit Plan',
        savedPlan: 'Saved in Visit Plan',
        close: 'Close details',
      },
    },
    hospitality: {
      eyebrow: 'Stay With Us in West Bay',
      title: 'Four Five-Star Hotels Under One Roof',
      subtitle:
        'Step directly from temperature-controlled concourses into Doha’s premier business and leisure towers, minutes from DECC Metro Station.',
      viewHotelInfoCta: 'Hotel Access Details',
      scheduleTitle: 'Opening Hours',
      hoursRows: [
        { days: 'Sunday – Wednesday', time: '10:00 AM – 10:00 PM' },
        { days: 'Thursday & Saturday', time: '10:00 AM – 12:00 AM' },
        { days: 'Friday', time: '10:00 AM – 11:00 AM · 1:00 PM – 12:00 AM' },
      ],
      transitTitle: 'Getting Here',
      transitItems: [
        { mode: 'By Metro', detail: 'Red Line · DECC Station (2-minute covered walkway)' },
        { mode: 'By Car', detail: '3,000+ shaded bays & VIP Valet at Main Entrance' },
        { mode: 'By Bus', detail: 'West Bay Karwa & Doha Metro Link Routes' },
      ],
    },
    servicesSection: {
      eyebrow: 'Guest Services',
      title: 'Thoughtful Concierge & Amenities',
      subtitle:
        'Every visit is supported by multilingual guest relations, complimentary valet assistance, and family comfort facilities.',
      conciergeCta: 'Contact Guest Relations',
      list: [
        {
          title: 'VIP Valet & EV Charging',
          detail: 'Dedicated arrival court at Main & North Entrances with rapid electric charging.',
        },
        {
          title: 'Multilingual Concierge Desk',
          detail: 'Ground Floor Royal Concourse assistance for wayfinding, wheelchairs, and strollers.',
        },
        {
          title: 'Prayer Rooms & Family Suites',
          detail: 'Quiet, private prayer halls and baby-care lounges positioned across every level.',
        },
        {
          title: 'High-Speed Wi-Fi & Tax-Free Support',
          detail: 'Seamless complimentary connectivity throughout all five floors and dining terraces.',
        },
      ],
    },
    contact: {
      eyebrow: 'Guest Relations & Leasing',
      title: 'Speak With Our Doha Concierge Team',
      subtitle:
        'Submit a guest inquiry, leasing proposal, VIP concierge question, or lost-and-found report. Our West Bay desk responds promptly.',
      infoTitle: 'Direct Mall Desk',
      addressLabel: 'Address',
      addressValue: 'Conference Centre Street 22744, West Bay, Doha, Qatar',
      phoneLabel: 'Main & Information Desk',
      phoneValue: '+974 4483 9990 · Info +974 4493 3355',
      leasingLabel: 'Leasing Inquiries',
      leasingValue: '+974 4497 7444 · info@citycenterdoha.com',
      form: {
        inquiryType: 'Inquiry Type',
        types: {
          general: 'General Guest Inquiry',
          leasing: 'Retail & F&B Leasing',
          concierge: 'VIP Concierge Assistance',
          lost_found: 'Lost & Found Desk',
        },
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Tariq Al-Mansoor',
        email: 'Email Address',
        emailPlaceholder: 'name@company.com',
        phone: 'Phone Number (Optional)',
        phonePlaceholder: '+974 5500 0000',
        message: 'Message',
        messagePlaceholder: 'Tell us how our West Bay team can assist you...',
        submit: 'Send Inquiry',
        submitting: 'Sending...',
        successTitle: 'Inquiry Received',
        successBody:
          'Thank you for contacting City Center Doha. Our guest relations team has logged your request under reference',
        sendAnother: 'Submit Another Request',
      },
    },
    visitPlan: {
      savedBanner: (n: number) => `${n} ${n === 1 ? 'venue' : 'venues'} saved in your visit plan`,
      clear: 'Clear plan',
    },
    footer: {
      about:
        'City Center Doha brings together iconic global retail, authentic Qatari hospitality, fine dining, and family entertainment in the heart of West Bay.',
      exploreHeading: 'Explore',
      transitHeading: 'Get Here',
      contactHeading: 'Contact Info',
      pressReleases: 'Press Releases',
      copyright: 'A subsidiary of Aamal Company Q.P.S.C. © 2026 City Center Doha · All rights reserved',
    },
  },
  ar: {
    brandName: 'سيتي سنتر الدوحة',
    brandArabicSub: 'City Center Doha',
    nav: {
      shops: 'المتاجر',
      dining: 'المطاعم',
      entertainment: 'الترفيه',
      services: 'الخدمات',
      stay: 'الإقامة',
      contact: 'تواصل معنا',
    },
    controls: {
      contactCta: 'تواصل معنا',
      darkMode: 'التبديل إلى الوضع الداكن',
      lightMode: 'التبديل إلى الوضع الفاتح',
      switchToArabic: 'العربية',
      switchToEnglish: 'EN',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    statusBar: {
      nowOpen: 'مفتوح الآن',
      closedNow: 'يفتح ١٠:٠٠ صباحاً',
      scheduleLabel: 'السبت – الجمعة · من ١٠:٠٠ صباحاً',
      mapCta: 'خريطة المول التفاعلية',
      aboutCta: 'عن سيتي سنتر',
      zonesCta: 'استكشف مناطق المول الست',
    },
    hero: {
      eyebrow: 'الخليج الغربي · الدوحة، قطر · منذ ٢٠٠١',
      title: 'وجهة التسوق والضيافة الراقية في قلب الدوحة',
      subtitle:
        'خمسة طوابق رحبة تحتضن أكثر من ٢٦٠ علامة تجارية عالمية وبيوت العود والعطور الأصيلة و٣٨ مطعماً ومقهى، مع اتصال مباشر بأربعة فنادق خمس نجوم.',
      primaryCta: 'استكشف الدليل',
      secondaryCta: 'خريطة الطوابق',
      metrics: [
        { value: '+260', label: 'متجر وعلامة عالمية' },
        { value: '+38', label: 'مطعم ومقهى' },
        { value: '5', label: 'طوابق متصلة' },
        { value: '4', label: 'فنادق خمس نجوم متصلة' },
      ],
    },
    pillars: {
      sectionTitle: 'تجارب منتقاة عبر خمسة طوابق',
      sectionSubtitle:
        'تصميم معماري انسيابي يجمع بين قهوة الصباح المختصة والتسوق الفاخر وعروض السينما المسائية.',
      items: [
        {
          id: 'shops',
          index: '01',
          title: 'الأزياء والعود والعطور',
          description:
            'أرقى دور الأزياء العالمية جنباً إلى جنب مع بيوت العود الخليجية ومستحضرات التجميل الفاخرة.',
          cta: 'تصفح المتاجر',
          category: 'fashion' as const,
        },
        {
          id: 'dining',
          index: '02',
          title: 'المطاعم والمقاهي',
          description:
            'مقاهٍ مضيئة ومطابخ عالمية وجلسات راقية مطلة على البهو المركزي.',
          cta: 'استكشف المطاعم',
          category: 'dining' as const,
        },
        {
          id: 'entertainment',
          index: '03',
          title: 'السينما والترفيه العائلي',
          description:
            '١٤ قاعة سينما بتقنية دولبي أتموس وأجنحة كبار الشخصيات مع مساحات ترفيهية متكاملة للعائلات.',
          cta: 'استكشف الترفيه',
          category: 'entertainment' as const,
        },
      ],
    },
    zones: {
      eyebrow: 'أقسام ومناطق المول الرئيسية',
      title: 'ست وجهات متميزة تحت سقف واحد',
      subtitle:
        'تنقل بين أجنحة سيتي سنتر الدوحة الشهيرة من سوهو سكوير إلى السوق الذهبي والساحة العربية وجسر المترو.',
      filterZoneCta: 'استكشف الجناح',
      officialSiteCta: 'الصفحة الرسمية',
    },
    aboutBanner: {
      eyebrow: 'عن سيتي سنتر الدوحة',
      title: 'سيتي سنتر الدوحة أكثر من مجرد مركز تسوق',
      body: 'يقع في قلب منطقة الأعمال الحيوية في الخليج الغربي ومركز المعارض، ويجمع خمسة طوابق من الأزياء العالمية ومناطق ألعاب الأطفال ومجمع سينما من ١٤ شاشة و٣٨ مطعماً، مع اتصال مباشر ومكيف بمترو الدوحة وأفخم الفنادق.',
      ctaMap: 'افتح خريطة الطوابق',
      ctaDirections: 'الاتجاهات عبر الخريطة',
    },
    mallMap: {
      eyebrow: 'الدليل المكاني التفاعلي',
      title: 'استكشف الطوابق والمداخل والبوابات',
      subtitle:
        'اختر أي طابق لمعاينة الأجنحة الرئيسية وأهم المتاجر وأقرب مواقف السيارات ومدخل المترو.',
      floorVenuesHeading: 'أبرز الوجهات في هذا الطابق',
      officialSitumLink: 'فتح مسار الوصول في خرائط جوجل',
      exploreLevelCta: 'تصفح هذا الطابق في الدليل',
    },
    directory: {
      title: 'دليل المول التفاعلي',
      subtitle:
        'ابحث في المتاجر وبيوت العطور والمطاعم والمرافق الترفيهية حسب الاسم أو الفئة أو الطابق.',
      searchPlaceholder: 'ابحث عن متجر أو مطعم (مثل سيفورا، باتشي، سينما)...',
      searchLabel: 'البحث في دليل المول',
      floorLabel: 'الطابق',
      allFloors: 'جميع الطوابق',
      categories: {
        all: 'الكل',
        fashion: 'الأزياء',
        beauty: 'الجمال والعود',
        department: 'متاجر كبرى ومنزل',
        dining: 'المطاعم والمقاهي',
        entertainment: 'الترفيه',
      },
      resultsCount: (n: number) => `عرض ${n} وجهة`,
      clearFilters: 'إعادة ضبط البحث',
      emptyTitle: 'لا توجد نتائج مطابقة لبحثك',
      emptyBody: 'جرّب إزالة فلتر الطابق أو البحث باسم علامة تجارية أخرى.',
      viewDetails: 'تفاصيل الوجهة',
      modal: {
        level: 'الطابق',
        wing: 'الموقع والجناح',
        parking: 'أقرب موقف وبوابة',
        hours: 'ساعات العمل',
        telephone: 'الهاتف المباشر',
        savePlan: 'حفظ في خطة الزيارة',
        savedPlan: 'محفوظ في خطة الزيارة',
        close: 'إغلاق التفاصيل',
      },
    },
    hospitality: {
      eyebrow: 'أقم معنا في الخليج الغربي',
      title: 'أربعة فنادق خمس نجوم تحت سقف واحد',
      subtitle:
        'انتقل عبر ممرات مكيفة مباشرة من أجنحة الضيافة الفاخرة إلى قلب التسوق، على بعد دقيقتين من محطة مترو مركز المعارض.',
      viewHotelInfoCta: 'تفاصيل الفندق والاتصال',
      scheduleTitle: 'ساعات العمل',
      hoursRows: [
        { days: 'الأحد – الأربعاء', time: '١٠:٠٠ صباحاً – ١٠:٠٠ مساءً' },
        { days: 'الخميس والسبت', time: '١٠:٠٠ صباحاً – ١٢:٠٠ منتصف الليل' },
        { days: 'الجمعة', time: '١٠:٠٠ – ١١:٠٠ صباحاً · ١:٠٠ ظهراً – ١٢:٠٠ منتصف الليل' },
      ],
      transitTitle: 'طرق الوصول',
      transitItems: [
        { mode: 'بالمترو', detail: 'الخط الأحمر · محطة مركز المعارض (ممر مكيف بدقيقتين)' },
        { mode: 'بالسيارة', detail: 'أكثر من ٣٠٠٠ موقف مظلل وخدمة صف السيارات لكبار الشخصيات' },
        { mode: 'بالحافلة', detail: 'حافلات كروة وخدمة مترو لينك الخليج الغربي' },
      ],
    },
    servicesSection: {
      eyebrow: 'خدمات الزوار',
      title: 'خدمة كونسيرج ومرافق متكاملة',
      subtitle:
        'نحرص على توفير أقصى درجات الراحة من لحظة وصولك عبر فريق علاقات الضيوف متعدد اللغات.',
      conciergeCta: 'تواصل مع مكتب علاقات الضيوف',
      list: [
        {
          title: 'خدمة صف السيارات وشحن المركبات',
          detail: 'ساحة استقبال مخصصة عند البوابات الرئيسية والشمالية مع نقاط شحن كهربائي.',
        },
        {
          title: 'مكتب الكونسيرج متعدد اللغات',
          detail: 'مساعدة فورية في البهو الرئيسي للإرشاد وتوفير الكراسي المتحركة وعربات الأطفال.',
        },
        {
          title: 'المصليات ومرافق العائلات',
          detail: 'مصليات هادئة وغرف عناية بالأطفال موزعة بعناية في جميع الطوابق.',
        },
        {
          title: 'إنترنت فائق السرعة ودعم الضيوف',
          detail: 'تغطية واي فاي مجانية في جميع أرجاء المول وشرفات المطاعم.',
        },
      ],
    },
    contact: {
      eyebrow: 'علاقات الضيوف والتأجير',
      title: 'تواصل مع فريق الكونسيرج في الدوحة',
      subtitle:
        'أرسل استفسارك العام أو طلب التأجير التجاري أو خدمة كبار الشخصيات أو بلاغات المفقودات.',
      infoTitle: 'مكتب الاستعلامات المباشر',
      addressLabel: 'العنوان',
      addressValue: 'شارع مركز المؤتمرات ٢٢٧٤٤، الخليج الغربي، الدوحة، قطر',
      phoneLabel: 'مكتب الاستعلامات الرئيسي',
      phoneValue: '+974 4483 9990 · الاستعلامات +974 4493 3355',
      leasingLabel: 'إدارة التأجير التجاري',
      leasingValue: '+974 4497 7444 · info@citycenterdoha.com',
      form: {
        inquiryType: 'نوع الاستفسار',
        types: {
          general: 'استفسار عام للزوار',
          leasing: 'تأجير المساحات التجارية والمطاعم',
          concierge: 'مساعدة كبار الشخصيات',
          lost_found: 'قسم المفقودات',
        },
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'مثال: طارق المنصور',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'name@company.com',
        phone: 'رقم الهاتف (اختياري)',
        phonePlaceholder: '+974 5500 0000',
        message: 'الرسالة',
        messagePlaceholder: 'اكتب تفاصيل استفسارك وسيتواصل معك فريقنا...',
        submit: 'إرسال الطلب',
        submitting: 'جاري الإرسال...',
        successTitle: 'تم استلام طلبك بنجاح',
        successBody: 'شكراً لتواصلك مع سيتي سنتر الدوحة. تم تسجيل طلبك برقم مرجعي',
        sendAnother: 'إرسال طلب آخر',
      },
    },
    visitPlan: {
      savedBanner: (n: number) => `تم حفظ ${n} وجهة في خطة زيارتك`,
      clear: 'مسح الخطة',
    },
    footer: {
      about:
        'يجمع سيتي سنتر الدوحة بين أرقى العلامات التجارية العالمية والضيافة القطرية الأصيلة والمطاعم الراقية والترفيه العائلي في قلب الخليج الغربي.',
      exploreHeading: 'استكشف',
      transitHeading: 'طرق الوصول',
      contactHeading: 'معلومات التواصل',
      pressReleases: 'البيانات الصحفية',
      copyright: 'إحدى شركات أعمال ش.م.ع.ق © ٢٠٢٦ سيتي سنتر الدوحة · جميع الحقوق محفوظة',
    },
  },
} as const;

export function getTranslation(lang: Language) {
  return TRANSLATIONS[lang];
}
