import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type TrailPoint = {
  id: number;
  x: number;
  y: number;
  size: number;
};

const MAX_POINTS = 20;
const POINT_TTL_MS = 420;

const MouseFireTrail = () => {
  const [points, setPoints] = useState<TrailPoint[]>([]);
  const idRef = useRef(0);
  const canRender = useMemo(() => {
    if (typeof window === 'undefined') return false;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    return !prefersReducedMotion && finePointer;
  }, []);

  useEffect(() => {
    if (!canRender) return;

    const handleMouseMove = (event: MouseEvent) => {
      const nextPoint: TrailPoint = {
        id: idRef.current++,
        x: event.clientX,
        y: event.clientY,
        size: 8 + Math.random() * 10,
      };

      setPoints((previous) => [...previous.slice(-(MAX_POINTS - 1)), nextPoint]);

      window.setTimeout(() => {
        setPoints((previous) => previous.filter((point) => point.id !== nextPoint.id));
      }, POINT_TTL_MS);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [canRender]);

  if (!canRender) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <AnimatePresence>
        {points.map((point) => (
          <motion.div
            key={point.id}
            className="absolute rounded-full"
            style={{
              left: point.x,
              top: point.y,
              width: point.size,
              height: point.size,
              transform: 'translate(-50%, -50%)',
              background:
                'radial-gradient(circle, hsl(var(--accent)) 0%, hsl(var(--campfire)) 45%, hsl(var(--rust) / 0.18) 100%)',
              boxShadow:
                '0 0 10px hsl(var(--accent) / 0.8), 0 0 24px hsl(var(--campfire) / 0.6), 0 0 44px hsl(var(--campfire) / 0.35)',
            }}
            initial={{ opacity: 0.95, scale: 1, filter: 'blur(0px)' }}
            animate={{ opacity: 0, scale: 0.2, filter: 'blur(1.5px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MouseFireTrail;