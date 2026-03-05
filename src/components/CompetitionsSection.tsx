import { useState } from 'react';
import { motion } from 'framer-motion';
import CompetitionModal, { type Competition } from './CompetitionModal';
import roboraceImage from '@/assets/robomania2k26/roborace.png';
import lineFollowerImage from '@/assets/robomania2k26/linefollwer.png';
import robosumoImage from '@/assets/robomania2k26/robosumo.png';
import ticImage from '@/assets/robomania2k26/TIC.png';
import eventScheduleFile from '@/assets/robomania2k26/event.jpeg';

const competitions: Competition[] = [
  {
    id: 'roborace',
    name: 'RoboRace',
    emoji: '',
    tagline: 'Speed. Precision. Victory.',
    totalPrize: '₹15,000',
    prizes: [
      { place: '1st Place', amount: '₹7,000' },
      { place: '2nd Place', amount: '₹5,000' },
      { place: '3rd Place', amount: '₹3,000' },
    ],
    rules: [
      'Team of 3–4 members same college',
      'Robot must be manually controlled (wired/wireless)',
      'Maximum dimensions: 30cm × 30cm × 25cm',
      'Robot must complete the track in minimum time',
      'Obstacles include ramps, turns, and narrow paths',
      'No ready-made kits or Lego robots allowed',
      'Judges\' decision is final',
    ],
    registerLink: 'https://forms.gle/sfYYKYbFcFYpNTTB9',
    rulebookLink: 'https://drive.google.com/file/d/1Gfm_eCegnJeRj9vAdcCI2AM48fQyy8Dp/view?usp=drivesdk',
    rulebookFileName: 'ROBORACE-Rulebook.pdf',
    coordinators: [
      { name: 'Sagar Swarup Sahoo', phone: '+91 8327777061' },
      { name: 'Aditya Prasad Samanta', phone: '+91 7978704186' },
    ],
  },
  {
    id: 'hackathon',
    name: 'The Innovation Challenge',
    emoji: '',
    tagline: '(Hardware Hackathon) — IoT Based — 10 Hour Innovation Sprint',
    duration: 'Day 1: 6 hr + Day 2: 4 hr',
    totalPrize: '₹15,000',
    prizes: [
      { place: '1st Place', amount: '₹7,000' },
      { place: '2nd Place', amount: '₹5,000' },
      { place: '3rd Place', amount: '₹3,000' },
    ],
    rules: [
      'Team of 3–5 members any college',
      'Theme: IoT-based solutions',
      'Duration: Day 1: 6 hr + Day 2: 4 hr',
      'Bring your own laptops and hardware',
      'Prototype must be demonstrated live',
      'Plagiarism leads to disqualification',
      'Judging based on innovation, feasibility, and presentation',
      'Internet access will be provided',
    ],
    registerLink: 'https://forms.gle/bUPH21r7zBHcGc4h7',
    rulebookLink: 'https://drive.google.com/file/d/1VqF7IIQ7LKo6PpMw8RLkxyMEe6rCvEoU/view?usp=drivesdk',
    rulebookFileName: 'TIC-Rulebook.pdf',
    coordinators: [
      { name: 'Arpit Kumar Khamari', phone: '+91 8093591188' },
      { name: 'Srusti Sikha Tripathy', phone: '+91 9348526887' },
    ],
  },
  {
    id: 'linefollower',
    name: 'Line Follower',
    emoji: '',
    tagline: 'Follow the path. Lead the race.',
    totalPrize: '₹8,000',
    prizes: [
      { place: '1st Place', amount: '₹5,000' },
      { place: '2nd Place', amount: '₹3,000' },
    ],
    rules: [
      'Autonomous line-following robot',
      'Team of 2–3 members from same college',
      'Must follow a black line on white surface',
      'Maximum dimensions: 25cm × 25cm × 20cm',
      'No remote control allowed during the run',
      'Fastest completion time wins',
      'Robot must stay on track — 2 derails = disqualification',
    ],
    registerLink: 'https://forms.gle/PFddXReoTzBNTjje7',
    rulebookLink: 'https://drive.google.com/file/d/1nXPg4mvcYbyCMm7BDFbODoeYRvjam69T/view?usp=drivesdk',
    rulebookFileName: 'LINE-FOLLOWER-Rulebook.pdf',
    coordinators: [
      { name: 'Piyus Patra', phone: '+91 9348986084' },
      { name: 'Mihir Kumar Panda', phone: '+91 7752099950' },
    ],
  },
  {
    id: 'robosumo',
    name: 'Robo Sumo',
    emoji: '',
    tagline: 'Push or be pushed. Only the strong survive.',
    totalPrize: '₹12,000',
    prizes: [
      { place: '1st Place', amount: '₹6,000' },
      { place: '2nd Place', amount: '₹4,000' },
      { place: '3rd Place', amount: '₹2,000' },
    ],
    rules: [
      'Two robots compete in a circular ring',
      'Team of 2–3 members from same college',
      'Goal: push opponent out of the ring',
      'Maximum dimensions: 30cm × 30cm',
      'Weight limit: 5kg',
      'Both autonomous and manual categories',
      'Match duration: 3 minutes per round',
      'Best of 3 rounds in knockout stages',
      'No destructive mechanisms allowed',
    ],
    registerLink: 'https://forms.gle/WKmQuus3tzhRaswF9',
    rulebookLink: 'https://drive.google.com/file/d/1MO27DKSl_cA3FBCxOEYo2Wo2RUg-TeL2/view?usp=drivesdk',
    rulebookFileName: 'ROBO-SUMO-Rulebook.pdf',
    coordinators: [
      { name: 'Avinash Mahapatra', phone: '+91 6371626623' },
      { name: 'Swastik Das', phone: '+91 9861000831' },
    ],
  },
];

const competitionImages: Record<string, string> = {
  roborace: roboraceImage,
  hackathon: ticImage,
  linefollower: lineFollowerImage,
  robosumo: robosumoImage,
};

const CompetitionsSection = () => {
  const [selected, setSelected] = useState<Competition | null>(null);

  return (
    <section id="competitions" className="relative py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">
            The Showdown
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose your arena. Prove your mettle. Take home the glory.
          </p>
          <div className="rope-separator w-48 mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {competitions.map((comp, i) => (
            <motion.div
              key={comp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group"
            >
              <div
                className="wood-texture rounded-xl p-6 h-full flex flex-col transition-all duration-500 cursor-pointer group-hover:scale-[1.03] group-hover:shadow-2xl group-hover:shadow-primary/20"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="mb-4 overflow-hidden rounded-lg border border-border bg-muted/30 aspect-[4/3]">
                  {competitionImages[comp.id] ? (
                    <img
                      src={competitionImages[comp.id]}
                      alt={`${comp.name} preview`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-xs text-muted-foreground px-3 text-center">
                      Add image for {comp.name}
                    </div>
                  )}
                </div>

                {(comp.icon || comp.emoji) && (
                  <div className="mb-4 flex justify-center">
                    {comp.icon ? (
                      <img src={comp.icon} alt={comp.name} className="h-12 w-12 object-contain" />
                    ) : (
                      <div className="text-5xl">{comp.emoji}</div>
                    )}
                  </div>
                )}
                <h3 className="font-western text-xl text-foreground text-center mb-2">{comp.name}</h3>
                <p className="text-sm text-muted-foreground text-center mb-4 italic">{comp.tagline}</p>

                {/* Prize highlight */}
                <div className="text-center mb-4 py-2 rounded-lg bg-background/30">
                  <p className="text-xs text-muted-foreground uppercase">Total Prize</p>
                  <p className="font-western text-xl text-accent text-glow">{comp.totalPrize}</p>
                </div>

                {comp.duration && (
                  <p className="text-xs text-center text-primary mb-4">⏱ {comp.duration}</p>
                )}

                <div className="mt-auto space-y-2">
                  <a
                    href={comp.registerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-2.5 rounded-lg font-western text-sm tracking-wider transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, hsl(25 80% 45%), hsl(15 70% 35%))',
                      color: 'hsl(45 70% 93%)',
                      border: '1px solid hsl(43 60% 40%)',
                    }}
                  >
                    Register
                  </a>
                  <button
                    onClick={() => setSelected(comp)}
                    className="block w-full text-center py-2.5 rounded-lg text-sm bg-secondary/60 text-secondary-foreground border border-border hover:bg-muted transition-colors"
                  >
                    More Info →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 wood-texture rounded-xl p-6 md:p-8 border border-border/50"
        >
          <h3 className="text-2xl md:text-3xl font-western text-accent text-glow text-center mb-3">
            Download Event Schedule
          </h3>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Click below to download the event schedule directly.
          </p>

          <a
            href={eventScheduleFile}
            download="event.jpeg"
            className="block w-full max-w-xs mx-auto text-center py-2.5 rounded-lg font-western text-sm tracking-wider transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, hsl(25 80% 45%), hsl(15 70% 35%))',
              color: 'hsl(45 70% 93%)',
              border: '1px solid hsl(43 60% 40%)',
            }}
          >
            Download Now
          </a>
        </motion.div>
      </div>

      <CompetitionModal competition={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default CompetitionsSection;
