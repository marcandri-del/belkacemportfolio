import { useState, useEffect } from 'react';
import { Menu, X, Scale, Sun, Moon, Languages } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { SlideTabs } from './ui/slide-tabs';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      // Change navbar style after scrolling past the splash screen (100vh - 100px)
      setIsScrolled(window.scrollY > window.innerHeight - 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.portfolio'), href: '#portfolio' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.blog'), href: '#blog' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 dark:bg-[#020249]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="bg-primary-600 text-white p-2 rounded-lg group-hover:bg-primary-500 transition-colors">
              <Scale size={24} />
            </div>
            <span className={`font-serif font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-gray-900 dark:text-white' : 'text-gray-900 dark:text-white drop-shadow-sm dark:drop-shadow-md'}`}>
              Tech4law
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <SlideTabs tabs={navLinks} />
            
            <div className="flex items-center gap-2">
              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className={`flex items-center gap-1 px-3 py-2 rounded-full font-medium text-sm transition-colors ${
                  isScrolled 
                    ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800' 
                    : 'text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20'
                }`}
                aria-label="Toggle language"
              >
                <Languages size={18} />
                <span>{language === 'en' ? 'AR' : 'EN'}</span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`p-2 rounded-full transition-colors ${
                  isScrolled 
                    ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800' 
                    : 'text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20'
                }`}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button & Toggles */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className={`p-2 rounded-full transition-colors ${
                isScrolled 
                  ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800' 
                  : 'text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20'
              }`}
              aria-label="Toggle language"
            >
              <Languages size={20} />
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-full transition-colors ${
                isScrolled 
                  ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800' 
                  : 'text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20'
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              className={`p-2 transition-colors ${isScrolled ? 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white' : 'text-gray-600 dark:text-white hover:text-gray-900 dark:hover:text-gray-200'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={{
              open: {
                height: "auto",
                opacity: 1,
                transition: {
                  height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.25 },
                  staggerChildren: 0.05,
                  delayChildren: 0.05
                }
              },
              closed: {
                height: 0,
                opacity: 0,
                transition: {
                  height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.2 },
                  staggerChildren: 0.03,
                  staggerDirection: -1
                }
              }
            }}
            className="overflow-hidden md:hidden absolute top-full left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-gray-100/50 dark:border-slate-800/50 shadow-lg py-4 px-4 flex flex-col space-y-3"
          >
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                variants={{
                  open: { x: 0, opacity: 1 },
                  closed: { x: -16, opacity: 0 }
                }}
                transition={{ type: "spring", stiffness: 350, damping: 26 }}
              >
                <a
                  href={link.href}
                  className="text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 block py-1.5 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
