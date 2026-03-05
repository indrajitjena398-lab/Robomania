import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const FooterSection = () => {
  return (
    <footer className="relative pt-16 pb-24 md:pt-24 md:pb-32 px-4 overflow-hidden">
      {/* Dark gradient bg */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, hsl(var(--background)) 0%, hsl(20 30% 4%) 100%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-4xl md:text-6xl font-western mb-3"
            style={{
              background: 'linear-gradient(180deg, hsl(43 80% 55%), hsl(25 80% 45%))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Robomania 2K26
          </h2>

          <p className="text-sand/70 italic text-lg md:text-xl mb-8 font-body">
            "Code Hard. Ride Fast. Rule the Arena."
          </p>

          <div className="rope-separator w-32 mx-auto mb-8" />

          <div className="space-y-2 text-sm text-muted-foreground mb-8">
            <p className="font-western text-foreground/80 text-base">Organized by Robostreaks Club</p>
            <p>Parala Maharaja Engineering College, Berhampur, Odisha</p>
            <div className="text-center text-foreground leading-6 pt-1 space-y-1">
              <p className="font-serif font-bold text-lg md:text-xl text-sand/90">For any query contact us</p>
              <p className="inline-flex items-center gap-2 justify-center w-full font-normal">
                <Phone className="w-4 h-4" />
                <span>Om Pratyush Nayak, Co-ordinator (+91 78478 71132)</span>
              </p>
              <p className="inline-flex items-center gap-2 justify-center w-full font-normal">
                <Phone className="w-4 h-4" />
                <span>Neha Sabat, Co-ordinator (+91 78478 71132)</span>
              </p>
            </div>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-6 mb-10">
            <a
              href="https://www.instagram.com/robo_pmec/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors text-sm inline-flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <a
              href="https://www.linkedin.com/company/robostreaks/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors text-sm inline-flex items-center gap-2"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:robostreaks@pmec.ac.in"
              className="text-muted-foreground hover:text-accent transition-colors text-sm inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>

          <div className="space-y-1 text-xs text-muted-foreground/50">
            <p>© 2026 All Rights Reserved.</p>
            <p className="max-w-xl mx-auto px-2 text-[11px] leading-relaxed text-muted-foreground/70">
              This site is protected by reCAPTCHA and the Google{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent"
              >
                Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent"
              >
                Terms of Service
              </a>{' '}
              apply.
            </p>
            <Link
              to="/website-dev-team"
              className="text-sm font-bold text-foreground hover:text-accent transition-colors"
            >
              Developed by WebsiteDev Team
            </Link>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default FooterSection;
