import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Star, Quote } from 'lucide-react';

const reviews = [
  { name: 'Ahmed K.', nameAr: 'أحمد ك.', rating: 5, text: 'Incredible work on my Mercedes. The ceramic coating is flawless!', textAr: 'عمل مذهل على مرسيدس الخاصة بي. طلاء السيراميك لا تشوبه شائبة!' },
  { name: 'Sarah M.', nameAr: 'سارة م.', rating: 5, text: 'Best PPF installation I have ever seen. VNV is truly premium.', textAr: 'أفضل تركيب فيلم حماية رأيته على الإطلاق. VNV فعلاً متميز.' },
  { name: 'Khalid R.', nameAr: 'خالد ر.', rating: 5, text: 'My BMW looks better than when I bought it. Amazing detailing!', textAr: 'BMW الخاصة بي تبدو أفضل من يوم شرائها. تفصيل مذهل!' },
];

const ReviewsSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="relative py-28 noise-overlay">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-3xl font-bold uppercase tracking-wider md:text-4xl red-line-accent"
        >
          <span className="metallic-text">{t('reviews.title')}</span>
        </motion.h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="glass-card hover-lift group relative overflow-hidden rounded-xl p-7"
            >
              {/* Decorative quote */}
              <Quote className="absolute -top-1 -right-1 h-16 w-16 text-primary/5 rotate-180" />
              
              <div className="relative">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground italic">
                  "{lang === 'ar' ? r.textAr : r.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {(lang === 'ar' ? r.nameAr : r.name).charAt(0)}
                  </div>
                  <p className="text-sm font-semibold text-foreground">{lang === 'ar' ? r.nameAr : r.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
