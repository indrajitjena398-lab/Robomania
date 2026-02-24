import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import laptopIcon from '@/assets/images/laptop.png';
import locationIcon from '@/assets/images/location.png';
import safejIcon from '@/assets/images/safej.png';

interface Sponsor {
  id: string;
  name: string;
  emoji: string;
  icon?: string;
  description: string;
  offer?: string;
  mapLink: string;
}

const sponsors: Sponsor[] = [
  {
    id: 'laptop-expert',
    name: 'Laptop Expert',
    emoji: '💻',
    icon: laptopIcon,
    description: 'Your one-stop shop for all laptop repairs and services in Berhampur.',
    offer: '30% discount on service charges with PMEC student ID card',
    mapLink: 'https://maps.app.goo.gl/qsPEPtw6CwFHkt657',
  },
  {
    id: 'journey-travels',
    name: 'Safe Journey Travels',
    emoji: '✈️',
    icon: safejIcon,
    description: 'Reliable travel partner for all your journey needs. Serving Berhampur and beyond.',
    mapLink: 'https://maps.app.goo.gl/A2S2gh8obKk8neaX9?g_st=aw',
  },
];

const SponsorsSection = () => {
  const [openSponsor, setOpenSponsor] = useState<string | null>(null);

  return (
    <section id="sponsors" className="relative py-14 md:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">
            Our Partners
          </h2>
          <p className="text-muted-foreground">The fine folk backing the showdown</p>
          <div className="rope-separator w-48 mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sponsors.map((sponsor, i) => (
            <motion.div
              key={sponsor.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <button
                onClick={() => setOpenSponsor(openSponsor === sponsor.id ? null : sponsor.id)}
                className="w-full wood-texture rounded-xl p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 cursor-pointer"
              >
                <div className="mb-4 flex justify-center">
                  {sponsor.icon ? (
                    <img src={sponsor.icon} alt={sponsor.name} className="h-20 w-20 object-contain" />
                  ) : (
                    <div className="text-5xl">{sponsor.emoji}</div>
                  )}
                </div>
                <h3 className="font-western text-xl text-foreground">{sponsor.name}</h3>
                <p className="text-xs text-sand/50 mt-2">Click for details</p>
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-10 text-center"
        >
          <div className="glass rounded-xl px-6 py-5 border border-border/50">
            <p className="font-western text-lg md:text-xl text-accent text-glow mb-3">Are you interested to become a partner ?</p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScVQSHx4sjQJPikenbqvx0MmZR4JaSMInOccEF2MdlbW0kLWA/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2.5 rounded-lg font-western text-sm tracking-wider transition-all hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, hsl(25 80% 45%), hsl(15 70% 35%))',
                color: 'hsl(45 70% 93%)',
                border: '1px solid hsl(43 60% 40%)',
              }}
            >
              connect now
            </a>
          </div>
        </motion.div>

        {/* Sponsor popup */}
        <AnimatePresence>
          {openSponsor && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setOpenSponsor(null)}
            >
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                className="glass rounded-2xl p-6 md:p-8 max-w-md w-full relative z-10"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setOpenSponsor(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-foreground hover:bg-primary/40 transition-colors"
                >
                  ✕
                </button>

                {(() => {
                  const s = sponsors.find((sp) => sp.id === openSponsor);
                  if (!s) return null;
                  return (
                    <>
                      <div className="mb-3 flex justify-center">
                        {s.icon ? (
                          <img src={s.icon} alt={s.name} className="h-14 w-14 object-contain" />
                        ) : (
                          <div className="text-4xl">{s.emoji}</div>
                        )}
                      </div>
                      <h3 className="font-western text-2xl text-accent text-glow mb-3">{s.name}</h3>
                      <p className="text-card-foreground/80 mb-4">{s.description}</p>
                      {s.offer && (
                        <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 mb-4">
                          <p className="text-sm text-primary font-western">🎁 {s.offer}</p>
                        </div>
                      )}
                      <a
                        href={s.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-2.5 rounded-lg font-western text-sm tracking-wider transition-all hover:scale-105"
                        style={{
                          background: 'linear-gradient(135deg, hsl(25 80% 45%), hsl(15 70% 35%))',
                          color: 'hsl(45 70% 93%)',
                          border: '1px solid hsl(43 60% 40%)',
                        }}
                      >
                        <span className="inline-flex items-center gap-2">
                          <img src={locationIcon} alt="Location" className="h-4 w-4 object-contain" />
                          <span>View Location</span>
                        </span>
                      </a>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SponsorsSection;
