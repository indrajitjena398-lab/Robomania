import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import DustParticles from './DustParticles';
import CountdownTimer from './CountdownTimer';
import heroDesert from '@/assets/hero-desert.jpg';
import robomaniaLogo from '@/assets/images/robomania.png';

const HeroSection = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleRegistrationClick = () => {
    if (location.pathname === '/event') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    navigate('/event');
  };

  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-28 md:pt-32">
      {/* Desert background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroDesert})` }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-background/50" />

      {/* Sun glow */}
      <div
        className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, hsl(35 90% 60%), hsl(25 80% 40%) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <DustParticles count={30} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6"
        >
          <p className="text-xs md:text-sm text-sand tracking-[0.25em] uppercase mb-3">
            The Showdown Begins In
          </p>
          <div className="scale-90 md:scale-95 origin-top">
            <CountdownTimer />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: 'easeOut' }}
          className="mb-3"
          style={{
            filter: 'drop-shadow(0 4px 20px hsl(25 80% 40% / 0.4))',
          }}
        >
          <img
            src={robomaniaLogo}
            alt="Robomania"
            className="h-20 sm:h-28 md:h-36 lg:h-48 xl:h-56 w-auto mx-auto"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-lg md:text-xl font-western text-accent tracking-wider mb-1"
        >
          2K26
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="text-sm md:text-lg text-sand/80 italic mt-3 mb-8 max-w-lg mx-auto"
        >
          "Where Innovation Meets the Wild West"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="md:hidden flex justify-center"
        >
          <button
            type="button"
            onClick={handleRegistrationClick}
            className="px-5 py-2.5 rounded-lg font-western text-sm tracking-wider bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Registration
          </button>
        </motion.div>

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
