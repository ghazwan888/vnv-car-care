import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Crown, Star, Award, Gem } from 'lucide-react';

const LoyaltySection = () => {
  const { t } = useLanguage();

  const plans = [
    { key: 'silver', icon: Star, gradient: 'from-[hsla(0,0%,60%,0.15)] to-[hsla(0,0%,60%,0.05)]', iconColor: 'text-[hsl(0,0%,75%)]', borderHover: 'hover:border-[hsla(0,0%,75%,0.4)]' },
    { key: 'gold', icon: Award, gradient: 'from-[hsla(45,80%,55%,0.15)] to-[hsla(45,80%,55%,0.05)]', iconColor: 'text-[hsl(45,80%,55%)]', borderHover: 'hover:border-[hsla(45,80%,55%,0.4)]' },
    { key: 'vip', icon: Crown, gradient: 'from-primary/15 to-primary/5', iconColor: 'text-primary', borderHover: 'hover:border-primary/40' },
  ];

  return (
    <section id="loyalty" className="relative py-28 noise-overlay">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-center text-3xl font-bold uppercase tracking-wider md:text-4xl red-line-accent"
        >
          <span className="metallic-text">{t('loyalty.title')}</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center text-muted-foreground"
        >
          {t('loyalty.subtitle')}
        </motion.p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className={`glass-card hover-lift relative flex flex-col overflow-hidden rounded-xl border border-border p-8 transition-all duration-500 ${plan.borderHover}`}
            >
              {/* Gradient glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} style={{ opacity: 0.5 }} />

              <div className="relative">
                <plan.icon className={`mb-5 h-10 w-10 ${plan.iconColor}`} />
                <h3 className="mb-2 text-xl font-bold text-foreground">{t(`loyalty.${plan.key}`)}</h3>
                <p className="mb-5 text-sm text-muted-foreground">{t(`loyalty.${plan.key}.desc`)}</p>
                <ul className="flex-1 space-y-3 text-sm text-muted-foreground">
                  {[1, 2, 3].map(n => (
                    <li key={n} className="flex items-start gap-2">
                      <Gem className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      {t(`loyalty.${plan.key}.p${n}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoyaltySection;
