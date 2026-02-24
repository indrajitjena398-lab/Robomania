import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setExiting(true);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  const chambers = 6;
  const filledChambers = Math.floor((progress / 100) * chambers);

  const smokeParticles = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        size: 25 + Math.random() * 35,
        left: 35 + Math.random() * 30,
        delay: Math.random() * 3,
        duration: 2.5 + Math.random() * 2,
      })),
    []
  );

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Smoke */}
          {smokeParticles.map((s) => (
            <div
              key={s.id}
              className="absolute rounded-full bg-smoke/20 blur-2xl"
              style={{
                width: `${s.size}px`,
                height: `${s.size}px`,
                left: `${s.left}%`,
                top: '40%',
                animation: `smoke-rise ${s.duration}s ease-out ${s.delay}s infinite`,
              }}
            />
          ))}

          {/* Revolver Cylinder */}
          <div className="relative mb-10">
            <motion.div
              className="relative w-44 h-44 md:w-56 md:h-56 rounded-full flex items-center justify-center"
              style={{
                background: 'radial-gradient(circle at 40% 35%, hsl(22 12% 22%), hsl(20 12% 12%))',
                boxShadow:
                  'inset 0 0 40px rgba(0,0,0,0.6), 0 0 30px rgba(0,0,0,0.4), 0 0 2px hsl(30 20% 30%)',
                border: '3px solid hsl(30 15% 25%)',
              }}
              animate={{ rotate: progress * 6 }}
              transition={{ type: 'tween', ease: 'linear', duration: 0.04 }}
            >
              {/* Center pin */}
              <div
                className="absolute w-7 h-7 md:w-9 md:h-9 rounded-full z-10"
                style={{
                  background: 'radial-gradient(circle at 35% 30%, hsl(25 10% 32%), hsl(20 10% 18%))',
                  border: '2px solid hsl(25 12% 28%)',
                  boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.05)',
                }}
              />

              {/* Chambers */}
              {Array.from({ length: chambers }).map((_, i) => {
                const angle = (i * 60 - 90) * (Math.PI / 180);
                const radius = 55;
                const mdRadius = 70;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-9 h-9 md:w-11 md:h-11 rounded-full"
                    style={{
                      left: `calc(50% - 18px + ${Math.cos(angle) * radius}px)`,
                      top: `calc(50% - 18px + ${Math.sin(angle) * radius}px)`,
                      background:
                        i < filledChambers
                          ? 'radial-gradient(circle at 40% 35%, hsl(45 80% 60%), hsl(35 75% 42%))'
                          : 'radial-gradient(circle, hsl(20 12% 8%), hsl(20 8% 4%))',
                      border: `2px solid ${i < filledChambers ? 'hsl(43 65% 42%)' : 'hsl(20 12% 18%)'}`,
                      boxShadow:
                        i < filledChambers
                          ? '0 0 12px hsl(43 80% 50% / 0.4), inset 0 1px 2px hsl(45 60% 70% / 0.3)'
                          : 'inset 0 0 12px rgba(0,0,0,0.9)',
                    }}
                    animate={
                      i < filledChambers
                        ? { scale: [0.7, 1.15, 1] }
                        : { scale: 0.95 }
                    }
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                );
              })}
            </motion.div>
          </div>

          {/* Progress */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-4xl md:text-5xl font-western text-accent text-glow tracking-wider">
              {progress}%
            </p>
            <p className="text-sm text-muted-foreground mt-3 tracking-[0.3em] uppercase">
              Loading the Arena
            </p>
          </motion.div>

          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-primary/5 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
