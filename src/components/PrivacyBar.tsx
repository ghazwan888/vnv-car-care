import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const PrivacyBar = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('vnv-privacy');
    if (!accepted) setVisible(true);
  }, []);

  const handle = (choice: 'accept' | 'deny') => {
    localStorage.setItem('vnv-privacy', choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-[60] border-t border-border bg-card/95 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 py-4 sm:flex-row sm:gap-6">
            <p className="flex-1 text-xs text-muted-foreground sm:text-sm">
              {t('privacy.message')}{' '}
              <Link to="/privacy" className="text-primary underline">
                {t('privacy.link')}
              </Link>
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handle('accept')}
                className="rounded-md bg-primary px-5 py-2 text-xs font-semibold uppercase text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {t('privacy.accept')}
              </button>
              <button
                onClick={() => handle('deny')}
                className="rounded-md border border-border px-5 py-2 text-xs font-semibold uppercase text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {t('privacy.deny')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PrivacyBar;
