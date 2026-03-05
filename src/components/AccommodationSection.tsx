import { motion } from 'framer-motion';
import { Megaphone } from 'lucide-react';

const AccommodationSection = () => {
  return (
    <section className="relative py-20 md:py-32 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">
            <span
              style={{
                color: 'hsl(var(--destructive))',
                textShadow: '0 0 10px hsl(0 75% 50% / 0.65), 0 0 30px hsl(0 75% 45% / 0.45)',
              }}
            >
              ⚠️
            </span>{' '}
            Need Accomodation ?
          </h2>
          <p className="text-muted-foreground mb-8">Limited seats available. Register now to secure your stay.</p>
          <div className="rope-separator w-48 mx-auto mb-8" />

          <div
            className="rounded-2xl p-6 md:p-8 text-left"
            style={{
              background: 'linear-gradient(145deg, hsl(22 30% 12% / 0.92), hsl(20 35% 9% / 0.92))',
              border: '1px solid hsl(30 35% 28% / 0.7)',
              boxShadow: '0 0 20px hsl(25 70% 35% / 0.22), inset 0 0 24px hsl(20 55% 20% / 0.15)',
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              <div className="rounded-lg p-4 text-center bg-background/40 border border-accent/35">
                <div className="text-xs text-muted-foreground uppercase">Total Seats</div>
                <div className="font-western text-2xl text-accent">100</div>
              </div>
              <div className="rounded-lg p-4 text-center bg-background/40 border border-accent/35">
                <div className="text-xs text-muted-foreground uppercase">Girls</div>
                <div className="font-western text-2xl text-accent">30</div>
              </div>
              <div className="rounded-lg p-4 text-center bg-background/40 border border-accent/35">
                <div className="text-xs text-muted-foreground uppercase">Boys</div>
                <div className="font-western text-2xl text-accent">70</div>
              </div>
            </div>

            <p className="text-sm text-card-foreground/85 mb-5 pl-4 border-l-2 border-accent/40">
              Seats are limited and will be allotted on a first come first served basis.
            </p>

            <p className="text-sm font-bold text-destructive mb-5 pl-4 border-l-2 border-destructive/60 flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-destructive" aria-hidden="true" />
              No accomodation will be provided at spot registration.
            </p>

            <a
              href="https://forms.gle/14XuXasznKmhUvm76"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-6 py-3 rounded-lg font-western tracking-wider transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, hsl(25 80% 45%), hsl(15 70% 35%))',
                color: 'hsl(45 70% 93%)',
                border: '1px solid hsl(43 60% 40%)',
                boxShadow: '0 0 16px hsl(25 80% 45% / 0.25)',
              }}
            >
              Register for Accomodation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AccommodationSection;
