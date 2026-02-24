import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import robostreaksLogo from '@/assets/images/robostreaks.png';
import robomaniaLogo from '@/assets/images/robomania.png';

const stats = [
  { label: 'Members', value: 150, suffix: '+' },
  { label: 'Events', value: 25, suffix: '+' },
  { label: 'Projects', value: 40, suffix: '+' },
  { label: 'Awards', value: 15, suffix: '' },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(interval); }
      else setCount(current);
    }, 30);
    return () => clearInterval(interval);
  }, [started, target]);

  return <div ref={ref} className="text-3xl md:text-4xl font-western text-accent text-glow">{count}{suffix}</div>;
};

const cards = [
  {
    title: 'About Robostreaks',
    text: 'Robostreaks is the official robotics club of Parala Maharaja Engineering College (PMEC), Berhampur. It is a hub for innovation, design, and robotics development. The club organizes workshops, seminars, competitions and major technical events.',
    icon: robostreaksLogo,
  },
  {
    title: 'About Robomania',
    text: 'Robomania is the flagship annual robotics event organized by Robostreaks. It showcases innovation in robotics through competitions, hackathons, and demonstrations of autonomous and manual machines.',
    icon: robomaniaLogo,
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-14 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">
            The Story
          </h2>
          <div className="rope-separator w-48 mx-auto" />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="group"
            >
              <div className="wood-texture rounded-xl p-6 md:p-8 h-full transition-transform duration-500 group-hover:scale-[1.02] group-hover:shadow-2xl">
                <img src={card.icon} alt={card.title} className="h-12 w-auto mb-4" />
                <h3 className="text-xl md:text-2xl font-western text-foreground mb-4">{card.title}</h3>
                <p className="text-card-foreground/80 leading-relaxed text-sm md:text-base">{card.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rope separator */}
        <div className="rope-separator w-full mb-16" />

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-lg bg-secondary/50">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-muted-foreground mt-2 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bullet divider */}
      <div className="flex justify-center gap-3 mt-20">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="w-3 h-3 rounded-full bg-accent/60"
          />
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
