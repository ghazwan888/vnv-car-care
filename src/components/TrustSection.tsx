import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Award, Users, BadgeCheck } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

const AnimatedCounter = ({ target, suffix = '' }: { target: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const TrustSection = () => {
  const { t } = useLanguage();

  const items = [
    { icon: Shield, title: t('trust.equipment'), desc: t('trust.equipment.desc'), count: 100, suffix: '%' },
    { icon: Award, title: t('trust.certified'), desc: t('trust.certified.desc'), count: 50, suffix: '+' },
    { icon: Users, title: t('trust.experts'), desc: t('trust.experts.desc'), count: 1000, suffix: '+' },
    { icon: BadgeCheck, title: t('trust.warranty'), desc: t('trust.warranty.desc'), count: 5, suffix: 'yr' },
  ];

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
          <span className="metallic-text">{t('trust.title')}</span>
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="glass-card hover-lift group relative overflow-hidden rounded-xl p-7 text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 transition-all duration-500 group-hover:from-primary/5 group-hover:to-primary/10" />
              <div className="relative">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-500 group-hover:bg-primary/20 group-hover:shadow-[0_0_25px_hsla(0,100%,50%,0.15)]">
                  <item.icon className="h-8 w-8 text-primary transition-transform duration-500 group-hover:scale-110" />
                </div>
                <p className="mb-1 text-3xl font-black text-primary">
                  <AnimatedCounter target={item.count} suffix={item.suffix} />
                </p>
                <h3 className="mb-2 font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
