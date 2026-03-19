import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/96407773235005"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg"
        style={{ background: 'hsl(142, 70%, 45%)' }}
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6 text-primary-foreground" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full animate-ping" style={{ background: 'hsla(142, 70%, 45%, 0.3)', animationDuration: '2s' }} />
      </motion.a>

      {/* Phone */}
      <motion.a
        href="tel:07773235005"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg glow-red"
        aria-label="Call"
      >
        <Phone className="h-6 w-6" />
        <span className="absolute inset-0 rounded-full animate-ping bg-primary/30" style={{ animationDuration: '2.5s' }} />
      </motion.a>
    </div>
  );
};

export default FloatingButtons;
