import { motion } from 'framer-motion';

interface TimelineStop {
  id: number;
  title: string;
  date: string;
  subtitle?: string;
  details?: { day: string; events: string[] }[];
}

const stops: TimelineStop[] = [
  {
    id: 1,
    title: 'Registration Starts',
    date: '20.02.26',
    subtitle: 'Saddle up, partners!',
  },
  {
    id: 2,
    title: 'Registration Ending',
    date: 'Closing Soon',
    subtitle: 'Register Fast! 🏇',
  },
  {
    id: 3,
    title: 'Opening Ceremony',
    date: '6.3.26',
    subtitle: 'Grand Opening of Robomania',
  },
  {
    id: 4,
    title: 'Closing Ceremony',
    date: '7.3.26',
    subtitle: 'Finale & Closing Moments',
  },
  {
    id: 5,
    title: 'Certificate Distribution',
    date: 'Date Soon',
    subtitle: 'After the closing ceremony',
  },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="relative py-14 md:py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">
            The Roadmap
          </h2>
          <div className="rope-separator w-48 mx-auto" />
        </motion.div>

        {/* Desert road */}
        <div className="relative">
          {/* Road line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sand/30 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-8">
            {stops.map((stop, i) => (
              <motion.div
                key={stop.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="relative"
              >
                {/* Signboard */}
                <div
                  className="w-full wood-texture rounded-xl p-6 text-center"
                >
                  {/* Post */}
                  <div className="hidden md:block absolute left-1/2 -bottom-8 w-3 h-8 bg-wood-light -translate-x-1/2 rounded-b" />

                  <div className="h-10 w-10 mx-auto mb-2 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center font-western text-accent">
                    {stop.id}
                  </div>
                  <h3 className="font-western text-lg md:text-xl text-foreground mb-2">{stop.title}</h3>
                  <p className="text-accent font-western text-lg">{stop.date}</p>
                  {stop.subtitle && (
                    <p className="text-muted-foreground text-sm mt-2">{stop.subtitle}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
};

export default TimelineSection;
