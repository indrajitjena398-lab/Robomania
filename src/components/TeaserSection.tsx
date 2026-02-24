import { motion } from 'framer-motion';
import teaserVideo from '@/assets/video/video.mp4';

const TeaserSection = () => {
  return (
    <section id="teaser" className="relative py-14 md:py-22 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">Teaser</h2>
          <div className="rope-separator w-48 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto max-w-5xl rounded-2xl border-2 border-accent/60 bg-card/30 p-2 md:p-3 shadow-2xl shadow-black/40"
        >
          <div className="rounded-xl border border-border/70 overflow-hidden bg-background/60">
            <video
              className="w-full h-auto block"
              src={teaserVideo}
              controls
              preload="metadata"
              playsInline
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeaserSection;
