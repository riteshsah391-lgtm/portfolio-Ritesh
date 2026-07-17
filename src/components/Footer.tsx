import { Sparkles, ArrowUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const { settings } = useStore();

  return (
    <footer className="relative border-t border-navy-600/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-heading font-extrabold tracking-tight">
                <span className="text-text-primary">{settings.studioName}</span>
                <span className="gradient-text">{settings.studioNameAccent}</span>
              </span>
            </a>
            <p className="text-text-muted max-w-sm leading-relaxed">
              Crafting stunning visuals and cinematic video edits that captivate audiences and elevate brands to the next level.
            </p>
            <div className="flex gap-3 mt-6">
              {['Dr', 'Be', 'Tw', 'Li', 'Yt'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-navy-700/50 border border-navy-600/50 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 hover:bg-primary/10 transition-all duration-300 text-xs font-bold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-heading font-bold text-text-primary uppercase tracking-widest mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'Thumbnails', 'Social Media', 'Video Editing', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    className="text-sm text-text-muted hover:text-primary-light transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-heading font-bold text-text-primary uppercase tracking-widest mb-4">Services</h4>
            <ul className="space-y-3">
              {['Thumbnail Design', 'Instagram Posts', 'Facebook Posts', 'Video Editing', 'Brand Identity', 'Motion Graphics'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-text-muted hover:text-primary-light transition-colors duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-navy-600/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} {settings.studioName}{settings.studioNameAccent} Studio. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-navy-700/50 border border-navy-600/50 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 hover:bg-primary/10 transition-all duration-300"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
