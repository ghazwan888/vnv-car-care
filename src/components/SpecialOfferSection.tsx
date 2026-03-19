import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Sparkles, Eye, Gem, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const SpecialOfferSection = () => {
  const { t } = useLanguage();

  const includes = [
    { icon: Sparkles, key: 'offer.inc1' },
    { icon: Eye, key: 'offer.inc2' },
    { icon: Gem, key: 'offer.inc3' },
  ];

  return (
    <section id="offer" className="relative py-28">
      <div className="mx-auto max-w-4xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-8 md:p-14 noise-overlay"
        >
          {/* Animated glow orbs */}
          <motion.div
            className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary/15 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />

          <div className="relative z-10 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-4 inline-block rounded-full bg-primary/20 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary glow-pulse"
            >
              {t('offer.badge')}
            </motion.div>

            <h2 className="mb-3 text-2xl font-bold uppercase tracking-wider md:text-4xl">
              <span className="glow-red-text text-primary">{t('offer.title')}</span>
            </h2>

            <p className="mb-8 text-muted-foreground">{t('offer.subtitle')}</p>

            <motion.div
              className="mb-8 flex items-baseline justify-center gap-2"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-5xl font-black text-primary md:text-7xl" style={{ textShadow: '0 0 30px hsla(0,100%,50%,0.3)' }}>
                900,000
              </span>
              <span className="text-lg text-muted-foreground">{t('offer.currency')}</span>
            </motion.div>

            <div className="mb-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6">
              {includes.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <Check className="h-5 w-5 text-primary" />
                  <span className="text-sm text-foreground">{t(item.key)}</span>
                </motion.div>
              ))}
            </div>

            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-foreground">{t('offer.warranty')}</span>
            </div>

            <div>
              <Link
                to="/booking"
                className="btn-magnetic glow-red shimmer inline-block rounded-md bg-primary px-12 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground"
              >
                {t('hero.book')}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialOfferSection;
