import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Lang = 'en' | 'ar';

interface LanguageContextType {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  toggle: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.services': { en: 'Services', ar: 'الخدمات' },
  'nav.booking': { en: 'Book Now', ar: 'احجز الآن' },
  'nav.gallery': { en: 'Gallery', ar: 'المعرض' },
  'nav.contact': { en: 'Contact', ar: 'اتصل بنا' },
  'hero.headline': { en: 'Your Car Deserves Perfection', ar: 'سيارتك تستحق الكمال' },
  'hero.sub': { en: 'Luxury Protection. Perfect Finish.', ar: 'حماية فاخرة. لمسة نهائية مثالية.' },
  'hero.book': { en: 'Book Appointment', ar: 'احجز موعد' },
  'hero.explore': { en: 'Explore Services', ar: 'استكشف خدماتنا' },
  'trust.title': { en: 'Why Choose VNV?', ar: 'لماذا تختار VNV؟' },
  'trust.equipment': { en: 'Premium Equipment', ar: 'معدات متميزة' },
  'trust.equipment.desc': { en: 'State-of-the-art tools and materials from world-leading brands', ar: 'أدوات ومواد متطورة من أفضل العلامات التجارية العالمية' },
  'trust.certified': { en: 'Certified Films', ar: 'أفلام معتمدة' },
  'trust.certified.desc': { en: 'Authorized installer of premium protection films with full warranty', ar: 'مُركّب معتمد لأفلام الحماية المتميزة مع ضمان كامل' },
  'trust.experts': { en: 'Expert Technicians', ar: 'فنيون خبراء' },
  'trust.experts.desc': { en: 'Highly trained professionals with years of detailing experience', ar: 'محترفون مدربون بخبرة سنوات في العناية بالسيارات' },
  'trust.warranty': { en: 'Full Warranty', ar: 'ضمان شامل' },
  'trust.warranty.desc': { en: 'Complete peace of mind with our comprehensive service warranty', ar: 'راحة بال تامة مع ضمان الخدمة الشامل' },
  'services.title': { en: 'Our Premium Services', ar: 'خدماتنا المتميزة' },
  'services.polish': { en: 'Polishing', ar: 'البولش' },
  'services.polish.desc': { en: 'Professional machine polishing for a flawless mirror-like finish.', ar: 'تلميع آلي احترافي للحصول على لمعان مثالي كالمرآة.' },
  'services.ceramic': { en: 'Nano Ceramic Coating', ar: 'نانو سيراميك' },
  'services.ceramic.desc': { en: 'Diamond-hard nano ceramic coating for unmatched gloss and protection.', ar: 'طلاء نانو سيراميك صلب كالألماس لحماية ولمعان لا مثيل لهما.' },
  'services.ppf': { en: 'PPF Protection Film', ar: 'تغليف أفلام الحماية PPF' },
  'services.ppf.desc': { en: 'Invisible self-healing protection film to guard your paint.', ar: 'فيلم حماية غير مرئي ذاتي الشفاء لحماية طلاء سيارتك.' },
  'services.interior': { en: 'VIP Interior Detailing', ar: 'حمام داخلي VIP' },
  'services.interior.desc': { en: 'Deep VIP interior cleaning and conditioning for a showroom feel.', ar: 'تنظيف داخلي عميق VIP وتكييف بمظهر صالة العرض.' },
  'services.tinting': { en: 'Tinting', ar: 'تكحيل' },
  'services.tinting.desc': { en: 'Premium headlight and taillight tinting for a sleek, aggressive look.', ar: 'تكحيل احترافي للمصابيح الأمامية والخلفية لمظهر رياضي أنيق.' },
  'services.bookNow': { en: 'Book Now', ar: 'احجز الآن' },
  'gallery.title': { en: 'Our Work', ar: 'أعمالنا' },
  'reviews.title': { en: 'What Our Clients Say', ar: 'ماذا يقول عملاؤنا' },
  'packages.title': { en: 'Premium Packages', ar: 'الباقات المتميزة' },
  'packages.bronze': { en: 'Bronze', ar: 'برونزي' },
  'packages.silver': { en: 'Silver', ar: 'فضي' },
  'packages.gold': { en: 'Gold', ar: 'ذهبي' },
  'packages.vip': { en: 'VIP', ar: 'VIP' },
  'cta.title': { en: 'Book Your Appointment Now', ar: 'احجز موعدك الآن' },
  'cta.sub': { en: 'Experience the VNV difference. Your car deserves the best.', ar: 'اختبر فرق VNV. سيارتك تستحق الأفضل.' },
  'offer.badge': { en: '✨ Special Offer', ar: '✨ عرض مميز' },
  'offer.title': { en: 'Full Car PPF Protection', ar: 'تغليف أفلام الحماية PPF لكامل أجزاء السيارة' },
  'offer.subtitle': { en: 'Complete protection film coverage for your entire vehicle', ar: 'تغطية كاملة بأفلام الحماية لجميع أجزاء سيارتك' },
  'offer.currency': { en: 'IQD', ar: 'دينار' },
  'offer.inc1': { en: 'Polishing', ar: 'بولش' },
  'offer.inc2': { en: 'Tinting', ar: 'تكحيل' },
  'offer.inc3': { en: 'Nano Ceramic', ar: 'نانو سيراميك' },
  'offer.warranty': { en: '10 Years Real Warranty', ar: '10 سنوات ضمان حقيقي' },
  'hours.title': { en: 'Working Hours', ar: 'أوقات العمل' },
  'hours.time': { en: '10:00 AM — 2:00 PM', ar: 'من 10 صباحاً إلى 2 مساءً' },
  'contact.title': { en: 'Contact Us', ar: 'تواصل معنا' },
  'booking.title': { en: 'Book Your Appointment', ar: 'احجز موعدك' },
  'booking.service': { en: 'Select Service', ar: 'اختر الخدمة' },
  'booking.package': { en: 'Select Package', ar: 'اختر الباقة' },
  'booking.date': { en: 'Select Date', ar: 'اختر التاريخ' },
  'booking.time': { en: 'Select Time', ar: 'اختر الوقت' },
  'booking.car': { en: 'Car Model', ar: 'موديل السيارة' },
  'booking.name': { en: 'Full Name', ar: 'الاسم الكامل' },
  'booking.phone': { en: 'Phone Number', ar: 'رقم الهاتف' },
  'booking.notes': { en: 'Additional Notes', ar: 'ملاحظات إضافية' },
  'booking.confirm': { en: 'Confirm Booking', ar: 'تأكيد الحجز' },
  'booking.success': { en: 'Booking Confirmed!', ar: 'تم تأكيد الحجز!' },
  'booking.successMsg': { en: 'We will contact you shortly to confirm your appointment.', ar: 'سنتواصل معك قريباً لتأكيد موعدك.' },
  'footer.desc': { en: 'Specialized center for car care and PPF protection wrapping with the highest quality and real warranty.', ar: 'مركز متخصص في العناية بالسيارات وتغليف الحماية PPF بأعلى جودة وضمان حقيقي.' },
  'footer.rights': { en: '© 2026 VNV Car Care. All rights reserved.', ar: '© 2026 VNV Car Care. جميع الحقوق محفوظة.' },
  'loyalty.title': { en: 'Loyalty & Membership', ar: 'برنامج الولاء والعضوية' },
  'loyalty.subtitle': { en: 'Join our exclusive membership for premium benefits and rewards.', ar: 'انضم إلى عضويتنا الحصرية للحصول على مزايا ومكافآت متميزة.' },
  'loyalty.silver': { en: 'Silver Member', ar: 'عضوية فضية' },
  'loyalty.silver.desc': { en: 'Perfect start for regular car care.', ar: 'بداية مثالية للعناية المنتظمة بسيارتك.' },
  'loyalty.silver.p1': { en: '5% discount on all services', ar: 'خصم 5% على جميع الخدمات' },
  'loyalty.silver.p2': { en: 'Priority booking', ar: 'أولوية في الحجز' },
  'loyalty.silver.p3': { en: 'Free exterior wash monthly', ar: 'غسيل خارجي مجاني شهرياً' },
  'loyalty.gold': { en: 'Gold Member', ar: 'عضوية ذهبية' },
  'loyalty.gold.desc': { en: 'For those who demand excellence.', ar: 'لمن يطلبون التميز.' },
  'loyalty.gold.p1': { en: '10% discount on all services', ar: 'خصم 10% على جميع الخدمات' },
  'loyalty.gold.p2': { en: 'Free interior detailing quarterly', ar: 'تنظيف داخلي مجاني كل 3 أشهر' },
  'loyalty.gold.p3': { en: 'Exclusive member events', ar: 'فعاليات حصرية للأعضاء' },
  'loyalty.vip': { en: 'VIP Member', ar: 'عضوية VIP' },
  'loyalty.vip.desc': { en: 'The ultimate car care experience.', ar: 'تجربة العناية القصوى بسيارتك.' },
  'loyalty.vip.p1': { en: '15% discount on all services', ar: 'خصم 15% على جميع الخدمات' },
  'loyalty.vip.p2': { en: 'Free PPF touch-ups yearly', ar: 'صيانة PPF مجانية سنوياً' },
  'loyalty.vip.p3': { en: 'Dedicated personal advisor', ar: 'مستشار شخصي مخصص' },
  'privacy.message': { en: 'We use cookies to improve your experience.', ar: 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك.' },
  'privacy.link': { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
  'privacy.accept': { en: 'Accept', ar: 'قبول' },
  'privacy.deny': { en: 'Deny', ar: 'رفض' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('vnv-lang') as Lang) || 'en';
  });

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    localStorage.setItem('vnv-lang', lang);
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang, dir]);

  const toggle = () => setLang(prev => prev === 'en' ? 'ar' : 'en');

  const t = (key: string) => translations[key]?.[lang] || key;

  return (
    <LanguageContext.Provider value={{ lang, dir, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
