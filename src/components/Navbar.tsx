import { useState, useEffect } from 'react';
import { Menu, X, Briefcase } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Talent', href: '#talent' },
  { label: 'Opportunities', href: '#opportunities' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-navy-900/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              scrolled ? 'bg-navy-900' : 'bg-white/10'
            }`}>
              <Briefcase className={`w-5 h-5 transition-colors duration-300 ${
                scrolled ? 'text-accent-500' : 'text-accent-400'
              }`} />
            </div>
            <span className={`text-xl font-heading font-bold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-navy-900' : 'text-white'
            }`}>
              Recruit<span className={scrolled ? 'text-accent-500' : 'text-accent-400'}>Dude</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  scrolled
                    ? 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'
                    : 'text-navy-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent-500 text-navy-950 hover:bg-accent-400 transition-all duration-200 shadow-lg shadow-accent-500/25"
            >
              Hire Talent
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-navy-900' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-navy-100 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-navy-700 hover:bg-navy-50 hover:text-navy-900 font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-xl bg-accent-500 text-navy-950 font-semibold hover:bg-accent-400 transition-colors"
            >
              Hire Talent
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
