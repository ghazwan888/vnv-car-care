import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Sparkles, Gem, Shield, Car, Eye } from 'lucide-react';

const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    { icon: Sparkles, key: 'polish' },
    { icon: Gem, key: 'ceramic' },
    { icon: Shield, key: 'ppf' },
    { icon: Car, key: 'interior' },
    { icon: Eye, key: 'tinting' },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section id="services" className="relative py-28 noise-overlay">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-center"
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            {t('services.title')}
          </span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-3xl font-bold uppercase tracking-wider md:text-4xl red-line-accent"
        >
          <span className="metallic-text">{t('services.title')}</span>
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {services.map((s) => (
            <motion.div
              key={s.key}
              variants={item}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card hover-lift group relative flex flex-col items-center overflow-hidden rounded-xl p-7 text-center"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/0 via-primary/0 to-primary/0 transition-all duration-500 group-hover:from-primary/5 group-hover:via-primary/0 group-hover:to-primary/10" />

              <div className="relative mb-5 flex h-18 w-18 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-500 group-hover:bg-primary/20 group-hover:shadow-[0_0_25px_hsla(0,100%,50%,0.2)]">
                <s.icon className="h-8 w-8 text-primary transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="relative mb-2 text-base font-semibold text-foreground">{t(`services.${s.key}`)}</h3>
              <p className="relative mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{t(`services.${s.key}.desc`)}</p>
              <Link
                to="/booking"
                className="relative w-full rounded-lg bg-primary/10 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_5px_20px_hsla(0,100%,50%,0.3)]"
              >
                {t('services.bookNow')}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
