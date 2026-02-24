import { Instagram, Linkedin, Mail } from 'lucide-react';
import MainHeader from '@/components/MainHeader';

const WebsiteDevTeam = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <MainHeader />
      <section className="px-4 pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-western text-accent text-center mb-12">
            WebsiteDev Team
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-64 rounded-xl border border-border bg-card/60 p-6 flex items-center gap-5">
              <div className="w-36 h-36 md:w-40 md:h-40 rounded-full border border-border overflow-hidden shrink-0">
                <img
                  src="https://media.licdn.com/dms/image/v2/D5603AQFOVeV0fPbd3Q/profile-displayphoto-scale_400_400/B56ZyO._AZIIAg-/0/1771925406230?e=1773273600&v=beta&t=eAWfUBLmZsaMNLgOkzJs64J-LFYvP4WD_oWSW3G8_Zc"
                  alt="Indrajit Jena"
                  className="w-full h-full object-cover object-[center_40%]"
                />
              </div>
              <div className="text-left">
                <h2 className="text-lg md:text-xl font-bold text-foreground">Indrajit Jena</h2>
                <p className="text-sm text-muted-foreground">Branch: Electrical Engineering</p>
                <p className="text-sm text-muted-foreground">Robostreaks Member</p>
                <div className="flex items-center gap-3 mt-3 text-muted-foreground">
                  <a
                    href="https://www.linkedin.com/in/indrajit-jena-3183292a1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                    aria-label="Indrajit Jena LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/indrajitjenaofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                    aria-label="Indrajit Jena Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:indrajitjena308@gmail.com"
                    className="hover:text-accent transition-colors"
                    aria-label="Email Indrajit Jena"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="h-64 rounded-xl border border-border bg-card/60 p-6 flex flex-row-reverse items-center gap-5">
              <div className="w-36 h-36 md:w-40 md:h-40 rounded-full border border-border overflow-hidden shrink-0">
                <img
                  src="https://media.licdn.com/dms/image/v2/D5635AQE9DlopUw-0HA/profile-framedphoto-shrink_400_400/B56Zh0A0R_G4Ag-/0/1754293028304?e=1772478000&v=beta&t=gg02yX7QQKBSBVHViQRoaqlN9tZiGUlKHwPqifjIk3o"
                  alt="Priyanshu Sethy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <h2 className="text-lg md:text-xl font-bold text-foreground">Priyanshu Sethy</h2>
                <p className="text-sm text-muted-foreground">Branch: Electrical Engineering</p>
                <p className="text-sm text-muted-foreground">Robostreaks Member</p>
                <div className="flex items-center gap-3 mt-3 text-muted-foreground">
                  <a
                    href="https://www.linkedin.com/in/priyanshu-sethy-6b0870331/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                    aria-label="Priyanshu Sethy LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/_mr.unknown_0907"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                    aria-label="Priyanshu Sethy Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:anshusekhar0907@gmail.com"
                    className="hover:text-accent transition-colors"
                    aria-label="Email Priyanshu Sethy"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default WebsiteDevTeam;