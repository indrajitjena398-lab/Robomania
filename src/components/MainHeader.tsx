import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import robomaniaLogo from '@/assets/images/robomania.png';

const MainHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isHome = location.pathname === '/';
  const isEvent = location.pathname === '/event';

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    navigate('/');
  };

  const handleAnchorClick = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleMobileHomeClick = () => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
    closeMobileMenu();
  };

  const handleMobilePartnersClick = () => {
    if (isHome) {
      handleAnchorClick('sponsors');
    } else {
      navigate('/#sponsors');
    }
    closeMobileMenu();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[60] px-4 pt-4">
      <div className="relative max-w-6xl mx-auto glass rounded-xl px-4 py-3 border border-border/50">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" onClick={handleHomeClick} className="shrink-0">
            <img src={robomaniaLogo} alt="Robomania Home" className="h-10 md:h-12 w-auto" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <nav className="hidden md:flex items-center gap-3 md:gap-6 text-xs md:text-sm font-western tracking-wider">
            {isEvent ? (
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-foreground hover:text-accent transition-colors">
                Event
              </button>
            ) : (
              <Link to="/event" className="text-foreground hover:text-accent transition-colors">
                Event
              </Link>
            )}

            {/* <Link to="/winners" className="text-foreground hover:text-accent transition-colors">
              Winners
            </Link> */}

            {isHome ? (
              <button onClick={() => handleAnchorClick('sponsors')} className="text-foreground hover:text-accent transition-colors">
                Partners
              </button>
            ) : (
              <Link to="/#sponsors" className="text-foreground hover:text-accent transition-colors">
                Partners
              </Link>
            )}

            <Link to="/gallery" className="text-foreground hover:text-accent transition-colors">
              Gallery
            </Link>

            {isEvent ? (
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Registration
              </button>
            ) : (
              <Link
                to="/event"
                className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Registration
              </Link>
            )}
          </nav>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute left-1/2 top-[calc(100%+0.75rem)] -translate-x-1/2 w-[90vw] max-w-sm rounded-xl border border-border/50 bg-background/50 backdrop-blur-lg px-5 py-5">
            <nav className="flex flex-col items-center gap-4 text-sm font-western tracking-wider">
              <button onClick={handleMobileHomeClick} className="text-foreground hover:text-accent transition-colors">
                Home
              </button>

              {isEvent ? (
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    closeMobileMenu();
                  }}
                  className="text-foreground hover:text-accent transition-colors"
                >
                  Event
                </button>
              ) : (
                <Link to="/event" onClick={closeMobileMenu} className="text-foreground hover:text-accent transition-colors">
                  Event
                </Link>
              )}

              <button onClick={handleMobilePartnersClick} className="text-foreground hover:text-accent transition-colors">
                Partners
              </button>

              {/* <Link to="/winners" onClick={closeMobileMenu} className="text-foreground hover:text-accent transition-colors">
                Winners
              </Link> */}

              <Link to="/gallery" onClick={closeMobileMenu} className="text-foreground hover:text-accent transition-colors">
                Gallery
              </Link>

              {isEvent ? (
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    closeMobileMenu();
                  }}
                  className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Registration
                </button>
              ) : (
                <Link
                  to="/event"
                  onClick={closeMobileMenu}
                  className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Registration
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default MainHeader;