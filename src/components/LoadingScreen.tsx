import { motion, AnimatePresence } from 'framer-motion';
import vnvLogo from '@/assets/vnv-logo.png';

interface LoadingScreenProps {
  isLoading: boolean;
}

const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: '100dvh', width: '100vw' }}
        >
          {/* Radial glow */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-48 w-48 md:h-72 md:w-72 rounded-full bg-primary/15 blur-[80px] md:blur-[100px]"
            animate={{ scale: [0.9, 1.3, 0.9], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <motion.img
              src={vnvLogo}
              alt="VNV Car Care"
              className="h-24 w-auto sm:h-32 md:h-44"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                filter: 'drop-shadow(0 0 30px hsla(0,100%,50%,0.4))',
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-[10px] font-semibold uppercase tracking-[0.35em] text-muted-foreground"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Car Care
            </motion.p>

            <motion.div
              className="flex gap-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="h-0.5 w-6 sm:w-8 rounded-full bg-primary"
                  animate={{ opacity: [0.3, 1, 0.3], scaleX: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
