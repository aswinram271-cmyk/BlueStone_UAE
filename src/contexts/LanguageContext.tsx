import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ar' | 'ml';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.industries': 'Industries',
    'nav.certifications': 'Certifications',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact Us',
    'nav.getQuote': 'Get a Quote',
    
    // Hero
    'hero.badge': 'Trusted Manpower Partner Since 1994',
    'hero.title': 'Premier Manpower Supply Company in UAE',
    'hero.subtitle': 'Delivering skilled workforce solutions across welding, electrical, FMCG, construction, and industrial sectors with 30+ years of excellence.',
    'hero.cta.quote': 'Request a Quote',
    'hero.cta.services': 'Explore Services',
    'hero.cta.call': 'Call Now',
    'hero.cta.whatsapp': 'WhatsApp Us',
    
    // Stats
    'stats.years': 'Years Experience',
    'stats.workers': 'Skilled Workers',
    'stats.projects': 'Projects Completed',
    'stats.clients': 'Happy Clients',
    
    // About
    'about.title': 'About Gulf Manpower Solutions',
    'about.subtitle': 'Your Trusted Partner in Workforce Excellence',
    'about.description': 'With over three decades of experience, Gulf Manpower Solutions has established itself as a leading manpower supply company in the UAE. We specialize in providing highly skilled and certified professionals across multiple industries.',
    'about.mission.title': 'Our Mission',
    'about.mission.text': 'To deliver exceptional workforce solutions that drive productivity and success for our clients while maintaining the highest standards of safety, quality, and professionalism.',
    'about.vision.title': 'Our Vision',
    'about.vision.text': 'To be the most trusted and preferred manpower supply partner across the GCC region, known for our commitment to excellence and our contribution to industrial development.',
    'about.values.title': 'Our Values',
    'about.values.safety': 'Safety First',
    'about.values.quality': 'Quality Assured',
    'about.values.integrity': 'Integrity Always',
    'about.values.innovation': 'Continuous Innovation',
    
    // Services
    'services.title': 'Our Manpower Services',
    'services.subtitle': 'Comprehensive Workforce Solutions for Every Industry',
    'services.welding.title': 'Welding Manpower',
    'services.welding.desc': 'Certified welders including MIG, TIG, Arc, and specialized welding professionals for oil & gas, construction, and manufacturing sectors.',
    'services.electrical.title': 'Electrician Manpower',
    'services.electrical.desc': 'Licensed electricians for industrial, commercial, and residential projects with expertise in high-voltage systems and automation.',
    'services.fmcg.title': 'FMCG Manpower',
    'services.fmcg.desc': 'Trained personnel for fast-moving consumer goods industry including production, packaging, quality control, and logistics.',
    'services.warehouse.title': 'Warehouse & Cleaning',
    'services.warehouse.desc': 'Reliable warehouse helpers, cleaners, and facility maintenance staff for logistics centers and commercial establishments.',
    'services.pipeline.title': 'Gas Pipeline Services',
    'services.pipeline.desc': 'Specialized teams for gas pipeline installation, maintenance, and inspection with full regulatory compliance.',
    'services.dewatering.title': 'De-Watering Manpower',
    'services.dewatering.desc': 'Expert crews for groundwater management, dewatering operations, and water treatment in construction and mining projects.',
    'services.fabrication.title': 'Fabrication Manpower',
    'services.fabrication.desc': 'Skilled fabricators for structural steel, metal works, and custom fabrication projects across industrial sectors.',
    'services.learnMore': 'Learn More',
    'services.viewAll': 'View All Services',
    
    // Industries
    'industries.title': 'Industries We Serve',
    'industries.subtitle': 'Powering Success Across Diverse Sectors',
    'industries.oilgas': 'Oil & Gas',
    'industries.construction': 'Construction',
    'industries.manufacturing': 'Manufacturing',
    'industries.logistics': 'Logistics & Warehousing',
    'industries.hospitality': 'Hospitality',
    'industries.retail': 'Retail & FMCG',
    'industries.infrastructure': 'Infrastructure',
    'industries.marine': 'Marine & Offshore',
    
    // Certifications
    'cert.title': 'Certifications & Compliance',
    'cert.subtitle': 'Meeting the Highest Industry Standards',
    'cert.iso': 'ISO 9001:2015 Certified',
    'cert.ohsas': 'OHSAS 18001 Certified',
    'cert.uae': 'UAE Ministry of Labour Approved',
    'cert.gcc': 'GCC Certified Supplier',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Get in Touch for Your Manpower Needs',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.company': 'Company Name',
    'contact.form.message': 'Your Requirements',
    'contact.form.submit': 'Send Enquiry',
    'contact.info.address': 'Address',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.hours': 'Working Hours',
    
    // Footer
    'footer.description': 'Leading manpower supply company in UAE providing skilled workforce solutions across multiple industries since 1994.',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Our Services',
    'footer.contact': 'Contact Info',
    'footer.rights': 'All Rights Reserved',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    
    // CTA
    'cta.title': 'Ready to Build Your Workforce?',
    'cta.subtitle': 'Contact us today for a free consultation and customized manpower solution.',
    'cta.button': 'Get Started Now',
    
    // Common
    'common.whyChooseUs': 'Why Choose Us',
    'common.faq': 'Frequently Asked Questions',
    'common.readMore': 'Read More',
    'common.callNow': 'Call Now',
    'common.whatsapp': 'WhatsApp',
    'common.email': 'Email Us',
    'common.loading': 'Loading...',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.industries': 'الصناعات',
    'nav.certifications': 'الشهادات',
    'nav.gallery': 'المعرض',
    'nav.contact': 'اتصل بنا',
    'nav.getQuote': 'طلب عرض سعر',
    
    // Hero
    'hero.badge': 'شريك موثوق للقوى العاملة منذ 1994',
    'hero.title': 'شركة توريد القوى العاملة الرائدة في الإمارات',
    'hero.subtitle': 'نقدم حلول القوى العاملة الماهرة في قطاعات اللحام والكهرباء والسلع الاستهلاكية والبناء والصناعة مع أكثر من 30 عاماً من التميز.',
    'hero.cta.quote': 'طلب عرض سعر',
    'hero.cta.services': 'استكشف الخدمات',
    'hero.cta.call': 'اتصل الآن',
    'hero.cta.whatsapp': 'واتساب',
    
    // Stats
    'stats.years': 'سنوات الخبرة',
    'stats.workers': 'عامل ماهر',
    'stats.projects': 'مشروع مكتمل',
    'stats.clients': 'عميل سعيد',
    
    // About
    'about.title': 'عن حلول الخليج للقوى العاملة',
    'about.subtitle': 'شريكك الموثوق في التميز الوظيفي',
    'about.description': 'مع أكثر من ثلاثة عقود من الخبرة، رسخت حلول الخليج للقوى العاملة مكانتها كشركة رائدة في توريد القوى العاملة في الإمارات. نحن متخصصون في توفير محترفين ذوي مهارات عالية ومعتمدين في مختلف الصناعات.',
    'about.mission.title': 'مهمتنا',
    'about.mission.text': 'تقديم حلول استثنائية للقوى العاملة تعزز الإنتاجية والنجاح لعملائنا مع الحفاظ على أعلى معايير السلامة والجودة والاحترافية.',
    'about.vision.title': 'رؤيتنا',
    'about.vision.text': 'أن نكون الشريك الأكثر ثقة وتفضيلاً لتوريد القوى العاملة في منطقة الخليج، والمعروفين بالتزامنا بالتميز ومساهمتنا في التنمية الصناعية.',
    'about.values.title': 'قيمنا',
    'about.values.safety': 'السلامة أولاً',
    'about.values.quality': 'الجودة المضمونة',
    'about.values.integrity': 'النزاهة دائماً',
    'about.values.innovation': 'الابتكار المستمر',
    
    // Services
    'services.title': 'خدمات القوى العاملة',
    'services.subtitle': 'حلول شاملة للقوى العاملة لكل صناعة',
    'services.welding.title': 'عمال اللحام',
    'services.welding.desc': 'لحامون معتمدون بما في ذلك MIG وTIG وArc ومتخصصون للنفط والغاز والبناء والتصنيع.',
    'services.electrical.title': 'الكهربائيون',
    'services.electrical.desc': 'كهربائيون مرخصون للمشاريع الصناعية والتجارية والسكنية مع خبرة في أنظمة الجهد العالي.',
    'services.fmcg.title': 'عمال السلع الاستهلاكية',
    'services.fmcg.desc': 'موظفون مدربون لصناعة السلع الاستهلاكية بما في ذلك الإنتاج والتعبئة ومراقبة الجودة.',
    'services.warehouse.title': 'المستودعات والتنظيف',
    'services.warehouse.desc': 'مساعدو مستودعات وعمال نظافة وموظفو صيانة للمراكز اللوجستية والمنشآت التجارية.',
    'services.pipeline.title': 'خدمات أنابيب الغاز',
    'services.pipeline.desc': 'فرق متخصصة لتركيب وصيانة وفحص أنابيب الغاز مع الامتثال التنظيمي الكامل.',
    'services.dewatering.title': 'عمال نزح المياه',
    'services.dewatering.desc': 'طواقم خبيرة لإدارة المياه الجوفية وعمليات نزح المياه في مشاريع البناء والتعدين.',
    'services.fabrication.title': 'عمال التصنيع',
    'services.fabrication.desc': 'مصنعون ماهرون للفولاذ الإنشائي وأعمال المعادن ومشاريع التصنيع المخصصة.',
    'services.learnMore': 'اعرف المزيد',
    'services.viewAll': 'عرض جميع الخدمات',
    
    // Industries
    'industries.title': 'الصناعات التي نخدمها',
    'industries.subtitle': 'نقود النجاح عبر قطاعات متنوعة',
    'industries.oilgas': 'النفط والغاز',
    'industries.construction': 'البناء',
    'industries.manufacturing': 'التصنيع',
    'industries.logistics': 'اللوجستيات والتخزين',
    'industries.hospitality': 'الضيافة',
    'industries.retail': 'التجزئة والسلع الاستهلاكية',
    'industries.infrastructure': 'البنية التحتية',
    'industries.marine': 'البحرية والبحرية',
    
    // Certifications
    'cert.title': 'الشهادات والامتثال',
    'cert.subtitle': 'تلبية أعلى معايير الصناعة',
    'cert.iso': 'حاصلون على شهادة ISO 9001:2015',
    'cert.ohsas': 'حاصلون على شهادة OHSAS 18001',
    'cert.uae': 'معتمدون من وزارة العمل الإماراتية',
    'cert.gcc': 'مورد معتمد في دول الخليج',
    
    // Contact
    'contact.title': 'اتصل بنا',
    'contact.subtitle': 'تواصل معنا لاحتياجات القوى العاملة',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'رقم الهاتف',
    'contact.form.company': 'اسم الشركة',
    'contact.form.message': 'متطلباتك',
    'contact.form.submit': 'إرسال الاستفسار',
    'contact.info.address': 'العنوان',
    'contact.info.phone': 'الهاتف',
    'contact.info.email': 'البريد الإلكتروني',
    'contact.info.hours': 'ساعات العمل',
    
    // Footer
    'footer.description': 'شركة رائدة في توريد القوى العاملة في الإمارات تقدم حلول القوى العاملة الماهرة منذ 1994.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.services': 'خدماتنا',
    'footer.contact': 'معلومات الاتصال',
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    
    // CTA
    'cta.title': 'هل أنت مستعد لبناء قوتك العاملة؟',
    'cta.subtitle': 'اتصل بنا اليوم للحصول على استشارة مجانية وحل مخصص للقوى العاملة.',
    'cta.button': 'ابدأ الآن',
    
    // Common
    'common.whyChooseUs': 'لماذا تختارنا',
    'common.faq': 'الأسئلة الشائعة',
    'common.readMore': 'اقرأ المزيد',
    'common.callNow': 'اتصل الآن',
    'common.whatsapp': 'واتساب',
    'common.email': 'راسلنا',
    'common.loading': 'جاري التحميل...',
  },
  ml: {
    // Navigation
    'nav.home': 'ഹോം',
    'nav.about': 'ഞങ്ങളെക്കുറിച്ച്',
    'nav.services': 'സേവനങ്ങൾ',
    'nav.industries': 'വ്യവസായങ്ങൾ',
    'nav.certifications': 'സർട്ടിഫിക്കേഷനുകൾ',
    'nav.gallery': 'ഗാലറി',
    'nav.contact': 'ബന്ധപ്പെടുക',
    'nav.getQuote': 'ക്വോട്ട് നേടുക',
    
    // Hero
    'hero.badge': '1994 മുതൽ വിശ്വസനീയ മാൻപവർ പങ്കാളി',
    'hero.title': 'യുഎഇയിലെ പ്രമുഖ മാൻപവർ സപ്ലൈ കമ്പനി',
    'hero.subtitle': '30+ വർഷത്തെ മികവോടെ വെൽഡിംഗ്, ഇലക്ട്രിക്കൽ, FMCG, നിർമ്മാണ, വ്യാവസായിക മേഖലകളിൽ നൈപുണ്യമുള്ള തൊഴിലാളി പരിഹാരങ്ങൾ നൽകുന്നു.',
    'hero.cta.quote': 'ക്വോട്ട് അഭ്യർത്ഥിക്കുക',
    'hero.cta.services': 'സേവനങ്ങൾ പര്യവേക്ഷണം ചെയ്യുക',
    'hero.cta.call': 'ഇപ്പോൾ വിളിക്കുക',
    'hero.cta.whatsapp': 'വാട്ട്സ്ആപ്പ്',
    
    // Stats
    'stats.years': 'വർഷത്തെ അനുഭവം',
    'stats.workers': 'നൈപുണ്യമുള്ള തൊഴിലാളികൾ',
    'stats.projects': 'പൂർത്തിയാക്കിയ പ്രോജക്റ്റുകൾ',
    'stats.clients': 'സന്തുഷ്ടരായ ക്ലയന്റുകൾ',
    
    // About
    'about.title': 'ഗൾഫ് മാൻപവർ സൊലൂഷൻസിനെക്കുറിച്ച്',
    'about.subtitle': 'തൊഴിൽ മികവിൽ നിങ്ങളുടെ വിശ്വസ്ത പങ്കാളി',
    'about.description': 'മൂന്ന് ദശാബ്ദത്തിലേറെ അനുഭവപരിചയത്തോടെ, ഗൾഫ് മാൻപവർ സൊലൂഷൻസ് യുഎഇയിലെ മുൻനിര മാൻപവർ സപ്ലൈ കമ്പനിയായി സ്ഥാപിതമായിരിക്കുന്നു. വിവിധ വ്യവസായങ്ങളിൽ ഉയർന്ന നൈപുണ്യവും സർട്ടിഫൈഡുമായ പ്രൊഫഷണലുകളെ നൽകുന്നതിൽ ഞങ്ങൾ വിദഗ്ധരാണ്.',
    'about.mission.title': 'ഞങ്ങളുടെ ദൗത്യം',
    'about.mission.text': 'സുരക്ഷ, ഗുണനിലവാരം, പ്രൊഫഷണലിസം എന്നിവയുടെ ഉയർന്ന നിലവാരം നിലനിർത്തിക്കൊണ്ട് ഞങ്ങളുടെ ക്ലയന്റുകൾക്ക് ഉൽപാദനക്ഷമതയും വിജയവും നൽകുന്ന അസാധാരണ തൊഴിൽ പരിഹാരങ്ങൾ നൽകുക.',
    'about.vision.title': 'ഞങ്ങളുടെ കാഴ്ചപ്പാട്',
    'about.vision.text': 'GCC മേഖലയിലുടനീളം ഏറ്റവും വിശ്വസ്തവും മുൻഗണനയുള്ളതുമായ മാൻപവർ സപ്ലൈ പങ്കാളിയാകുക.',
    'about.values.title': 'ഞങ്ങളുടെ മൂല്യങ്ങൾ',
    'about.values.safety': 'സുരക്ഷ ആദ്യം',
    'about.values.quality': 'ഗുണനിലവാരം ഉറപ്പ്',
    'about.values.integrity': 'എപ്പോഴും സത്യസന്ധത',
    'about.values.innovation': 'തുടർച്ചയായ നവീകരണം',
    
    // Services
    'services.title': 'ഞങ്ങളുടെ മാൻപവർ സേവനങ്ങൾ',
    'services.subtitle': 'എല്ലാ വ്യവസായത്തിനും സമഗ്ര തൊഴിൽ പരിഹാരങ്ങൾ',
    'services.welding.title': 'വെൽഡിംഗ് മാൻപവർ',
    'services.welding.desc': 'MIG, TIG, Arc, സ്പെഷ്യലൈസ്ഡ് വെൽഡിംഗ് പ്രൊഫഷണലുകൾ ഉൾപ്പെടെ സർട്ടിഫൈഡ് വെൽഡർമാർ.',
    'services.electrical.title': 'ഇലക്ട്രീഷ്യൻ മാൻപവർ',
    'services.electrical.desc': 'വ്യാവസായിക, വാണിജ്യ, റെസിഡൻഷ്യൽ പ്രോജക്റ്റുകൾക്കായി ലൈസൻസുള്ള ഇലക്ട്രീഷ്യന്മാർ.',
    'services.fmcg.title': 'FMCG മാൻപവർ',
    'services.fmcg.desc': 'ഉൽപാദനം, പാക്കേജിംഗ്, ഗുണനിയന്ത്രണം എന്നിവ ഉൾപ്പെടെ FMCG വ്യവസായത്തിനായി പരിശീലനം ലഭിച്ച ഉദ്യോഗസ്ഥർ.',
    'services.warehouse.title': 'വെയർഹൗസ് & ക്ലീനിംഗ്',
    'services.warehouse.desc': 'ലോജിസ്റ്റിക്സ് സെന്ററുകൾക്കും വാണിജ്യ സ്ഥാപനങ്ങൾക്കും വിശ്വസനീയ വെയർഹൗസ് സഹായികൾ.',
    'services.pipeline.title': 'ഗ്യാസ് പൈപ്പ്ലൈൻ സേവനങ്ങൾ',
    'services.pipeline.desc': 'ഗ്യാസ് പൈപ്പ്ലൈൻ ഇൻസ്റ്റാളേഷൻ, മെയിന്റനൻസ്, പരിശോധന എന്നിവയ്ക്കായി സ്പെഷ്യലൈസ്ഡ് ടീമുകൾ.',
    'services.dewatering.title': 'ഡീ-വാട്ടറിംഗ് മാൻപവർ',
    'services.dewatering.desc': 'നിർമ്മാണ, ഖനന പ്രോജക്റ്റുകളിൽ ഭൂഗർഭജല മാനേജ്മെന്റിനായി വിദഗ്ധ ക്രൂകൾ.',
    'services.fabrication.title': 'ഫാബ്രിക്കേഷൻ മാൻപവർ',
    'services.fabrication.desc': 'ഘടനാപരമായ സ്റ്റീൽ, മെറ്റൽ വർക്കുകൾ, ഇഷ്ടാനുസൃത ഫാബ്രിക്കേഷൻ പ്രോജക്റ്റുകൾക്കായി നൈപുണ്യമുള്ള ഫാബ്രിക്കേറ്റർമാർ.',
    'services.learnMore': 'കൂടുതലറിയുക',
    'services.viewAll': 'എല്ലാ സേവനങ്ങളും കാണുക',
    
    // Industries
    'industries.title': 'ഞങ്ങൾ സേവനം നൽകുന്ന വ്യവസായങ്ങൾ',
    'industries.subtitle': 'വൈവിധ്യമാർന്ന മേഖലകളിൽ വിജയം കൈവരിക്കുന്നു',
    'industries.oilgas': 'എണ്ണ & വാതകം',
    'industries.construction': 'നിർമ്മാണം',
    'industries.manufacturing': 'നിർമ്മാണ വ്യവസായം',
    'industries.logistics': 'ലോജിസ്റ്റിക്സ് & വെയർഹൗസിംഗ്',
    'industries.hospitality': 'ഹോസ്പിറ്റാലിറ്റി',
    'industries.retail': 'റീട്ടെയിൽ & FMCG',
    'industries.infrastructure': 'അടിസ്ഥാന സൗകര്യം',
    'industries.marine': 'മറൈൻ & ഓഫ്ഷോർ',
    
    // Certifications
    'cert.title': 'സർട്ടിഫിക്കേഷനുകൾ & കംപ്ലയൻസ്',
    'cert.subtitle': 'ഉയർന്ന വ്യവസായ നിലവാരങ്ങൾ പാലിക്കുന്നു',
    'cert.iso': 'ISO 9001:2015 സർട്ടിഫൈഡ്',
    'cert.ohsas': 'OHSAS 18001 സർട്ടിഫൈഡ്',
    'cert.uae': 'UAE തൊഴിൽ മന്ത്രാലയം അംഗീകൃതം',
    'cert.gcc': 'GCC സർട്ടിഫൈഡ് സപ്ലയർ',
    
    // Contact
    'contact.title': 'ബന്ധപ്പെടുക',
    'contact.subtitle': 'നിങ്ങളുടെ മാൻപവർ ആവശ്യങ്ങൾക്കായി ബന്ധപ്പെടുക',
    'contact.form.name': 'പൂർണ്ണ നാമം',
    'contact.form.email': 'ഇമെയിൽ വിലാസം',
    'contact.form.phone': 'ഫോൺ നമ്പർ',
    'contact.form.company': 'കമ്പനി പേര്',
    'contact.form.message': 'നിങ്ങളുടെ ആവശ്യകതകൾ',
    'contact.form.submit': 'അന്വേഷണം അയയ്ക്കുക',
    'contact.info.address': 'വിലാസം',
    'contact.info.phone': 'ഫോൺ',
    'contact.info.email': 'ഇമെയിൽ',
    'contact.info.hours': 'പ്രവർത്തന സമയം',
    
    // Footer
    'footer.description': '1994 മുതൽ വിവിധ വ്യവസായങ്ങളിൽ നൈപുണ്യമുള്ള തൊഴിലാളി പരിഹാരങ്ങൾ നൽകുന്ന യുഎഇയിലെ പ്രമുഖ മാൻപവർ സപ്ലൈ കമ്പനി.',
    'footer.quickLinks': 'ദ്രുത ലിങ്കുകൾ',
    'footer.services': 'ഞങ്ങളുടെ സേവനങ്ങൾ',
    'footer.contact': 'ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ',
    'footer.rights': 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തമാണ്',
    'footer.privacy': 'സ്വകാര്യതാ നയം',
    'footer.terms': 'സേവന നിബന്ധനകൾ',
    
    // CTA
    'cta.title': 'നിങ്ങളുടെ തൊഴിൽശക്തി കെട്ടിപ്പടുക്കാൻ തയ്യാറാണോ?',
    'cta.subtitle': 'സൗജന്യ കൺസൾട്ടേഷനും ഇഷ്ടാനുസൃത മാൻപവർ സൊലൂഷനും ലഭിക്കാൻ ഇന്ന് ബന്ധപ്പെടുക.',
    'cta.button': 'ഇപ്പോൾ ആരംഭിക്കുക',
    
    // Common
    'common.whyChooseUs': 'എന്തുകൊണ്ട് ഞങ്ങളെ തിരഞ്ഞെടുക്കണം',
    'common.faq': 'പതിവ് ചോദ്യങ്ങൾ',
    'common.readMore': 'കൂടുതൽ വായിക്കുക',
    'common.callNow': 'ഇപ്പോൾ വിളിക്കുക',
    'common.whatsapp': 'വാട്ട്സ്ആപ്പ്',
    'common.email': 'ഇമെയിൽ ചെയ്യുക',
    'common.loading': 'ലോഡിംഗ്...',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved && ['en', 'ar', 'ml'].includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    if (language === 'ar') {
      document.body.classList.add('font-arabic');
    } else {
      document.body.classList.remove('font-arabic');
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
