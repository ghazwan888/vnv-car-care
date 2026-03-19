import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Clock } from 'lucide-react';

const WorkingHoursSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card glow-pulse relative overflow-hidden rounded-2xl p-10"
        >
          {/* Subtle animated glow */}
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 h-32 w-64 rounded-full bg-primary/10 blur-[80px]"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <div className="relative">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Clock className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-3 text-xl font-bold uppercase tracking-wider">
              <span className="metallic-text">{t('hours.title')}</span>
            </h3>
            <p className="text-lg text-muted-foreground">{t('hours.time')}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkingHoursSection;
