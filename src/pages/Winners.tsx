import { motion } from 'framer-motion';
import MainHeader from '@/components/MainHeader';

const eventWinners = [
  {
    event: 'ROBO RACE',
    winners: [
      { position: '1st', team: 'Team Name', members: 'Member Names' },
      { position: '2nd', team: 'Team Name', members: 'Member Names' },
      { position: '3rd', team: 'Team Name', members: 'Member Names' },
    ],
  },
  {
    event: 'ROBO SUMO',
    winners: [
      { position: '1st', team: 'Team Name', members: 'Member Names' },
      { position: '2nd', team: 'Team Name', members: 'Member Names' },
      { position: '3rd', team: 'Team Name', members: 'Member Names' },
    ],
  },
  {
    event: 'THE INNOVATION CHALLENGE',
    winners: [
      { position: '1st', team: 'Team Name', members: 'Member Names' },
      { position: '2nd', team: 'Team Name', members: 'Member Names' },
      { position: '3rd', team: 'Team Name', members: 'Member Names' },
    ],
  },
  {
    event: 'LINE FOLLOWER',
    winners: [
      { position: '1st', team: 'Team Name', members: 'Member Names' },
      { position: '2nd', team: 'Team Name', members: 'Member Names' },
    ],
  },
];

const Winners = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <MainHeader />
      <main className="pt-28 md:pt-32 px-4 pb-14 md:pb-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">
              Winners of Robomania2k25
            </h1>
            <div className="rope-separator w-48 mx-auto mt-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {eventWinners.map((eventData) => (
              <div
                key={eventData.event}
                className="glass rounded-xl border border-border/50 p-5 md:p-6"
              >
                <h2 className="font-western text-xl md:text-2xl text-accent text-glow mb-4">
                  {eventData.event}
                </h2>

                <div className="space-y-3">
                  {eventData.winners.map((winner) => (
                    <div
                      key={`${eventData.event}-${winner.position}`}
                      className="rounded-lg border border-border/40 px-4 py-3"
                    >
                      <p className="font-western text-sm md:text-base text-foreground">{winner.position}</p>
                      <p className="text-sm md:text-base text-foreground/80">{winner.team}</p>
                      <p className="text-xs md:text-sm text-muted-foreground">{winner.members}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Winners;