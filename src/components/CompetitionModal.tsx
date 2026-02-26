import { motion, AnimatePresence } from 'framer-motion';

export interface Competition {
  id: string;
  name: string;
  emoji: string;
  icon?: string;
  tagline: string;
  prizes: { place: string; amount: string }[];
  totalPrize: string;
  duration?: string;
  rules: string[];
  registerLink: string;
  rulebookLink: string;
  rulebookFileName: string;
  coordinators?: { name: string; phone: string }[];
}

interface CompetitionModalProps {
  competition: Competition | null;
  onClose: () => void;
}

const CompetitionModal = ({ competition, onClose }: CompetitionModalProps) => {
  return (
    <AnimatePresence>
      {competition && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="glass rounded-2xl p-6 md:p-8 max-w-xl w-full relative z-10 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-foreground hover:bg-primary/40 transition-colors"
            >
              ✕
            </button>

            {(competition.icon || competition.emoji) && (
              <div className="mb-2 flex justify-center">
                {competition.icon ? (
                  <img src={competition.icon} alt={competition.name} className="h-12 w-12 object-contain" />
                ) : (
                  <div className="text-4xl">{competition.emoji}</div>
                )}
              </div>
            )}
            <h3 className="font-western text-2xl md:text-3xl text-accent text-glow mb-1">
              {competition.name}
            </h3>
            <p className="text-muted-foreground mb-4">{competition.tagline}</p>

            {competition.duration && (
              <p className="text-sm text-primary font-western mb-4">⏱ {competition.duration}</p>
            )}

            {/* Prizes */}
            <div className="mb-6">
              <h4 className="font-western text-lg text-foreground mb-3">Prize Pool</h4>
              <div className="grid grid-cols-2 gap-2">
                {competition.prizes.map((p) => (
                  <div
                    key={p.place}
                    className="bg-secondary/60 rounded-lg p-3 text-center"
                  >
                    <div className="text-xs text-muted-foreground uppercase">{p.place}</div>
                    <div className="font-western text-accent text-glow">{p.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            {competition.coordinators && competition.coordinators.length > 0 && (
              <div className="mt-6">
                <h4 className="font-western text-lg text-foreground mb-3">Event Coordinators Contact:</h4>
                <div className="space-y-3">
                  {competition.coordinators.map((coordinator) => (
                    <div
                      key={`${coordinator.name}-${coordinator.phone}`}
                      className="bg-secondary/60 rounded-lg p-3 border border-border"
                    >
                      <p className="text-sm text-card-foreground font-medium">{coordinator.name}</p>
                      <a
                        href={`tel:${coordinator.phone.replace(/\s+/g, '')}`}
                        className="text-sm text-primary hover:underline"
                      >
                        {coordinator.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <a
                href={competition.registerLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-6 py-3 rounded-lg font-western tracking-wider transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, hsl(25 80% 45%), hsl(15 70% 35%))',
                  color: 'hsl(45 70% 93%)',
                  border: '1px solid hsl(43 60% 40%)',
                }}
              >
                Register Now
              </a>
              <a
                href={competition.rulebookLink}
                download={competition.rulebookFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-6 py-3 rounded-lg font-western tracking-wider bg-secondary text-secondary-foreground border border-border hover:bg-muted transition-colors"
              >
                📄 Download Rulebook
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CompetitionModal;
