import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import vnvLogo from '@/assets/vnv-logo.png';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-border py-16 noise-overlay">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center">
        <motion.img
          src={vnvLogo}
          alt="VNV Car Care"
          className="h-14 w-auto"
          whileHover={{ scale: 1.05 }}
          style={{ filter: 'drop-shadow(0 0 15px hsla(0,100%,50%,0.2))' }}
        />
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{t('footer.desc')}</p>
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <p className="text-xs text-muted-foreground/50">{t('footer.rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
