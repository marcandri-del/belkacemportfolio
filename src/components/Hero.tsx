import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ParticleTextEffect } from './ui/particle-text-effect';
import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const { t, dir } = useLanguage();

  return (
    <>
      {/* Splash Screen - Full viewport particle effect */}
      <section className="relative h-screen w-full overflow-hidden bg-gray-50 dark:bg-[#020249] flex flex-col transition-colors duration-300">
        <div className="absolute inset-0 z-0">
          <ParticleTextEffect words={["TECH4LAW", "LAW", "TECH", "JUSTICE", "INNOVATE"]} />
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-400 dark:text-white/50 animate-bounce pointer-events-none z-10"
        >
          <span className="text-xs tracking-[0.2em] uppercase mb-2">{t('hero.scrollDown')}</span>
          <ChevronDown size={20} />
        </motion.div>
      </section>

      {/* Hero Content - Revealed on scroll */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-[#020249] py-20 transition-colors duration-300">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className={`absolute top-0 ${dir === 'rtl' ? 'left-0 -translate-x-20 skew-x-12' : 'right-0 translate-x-20 -skew-x-12'} w-1/2 h-full bg-primary-50 dark:bg-primary-900/10 transform opacity-50`}></div>
          <div className={`absolute -top-24 ${dir === 'rtl' ? '-right-24' : '-left-24'} w-96 h-96 bg-primary-100 dark:bg-primary-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30`}></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.08] lg:leading-[1.05] mb-6 transition-colors">
              {t('hero.title1')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-primary-700 to-amber-600 dark:from-primary-400 dark:via-primary-300 dark:to-amber-200">
                {t('hero.title2')}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-gray-500 dark:text-gray-300 mb-12 max-w-3xl leading-relaxed tracking-wide font-sans font-normal mx-auto transition-colors">
              {t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://tech4law-mp8t.vercel.app/#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-gray-950 to-gray-800 dark:from-primary-600 dark:to-primary-700 hover:from-primary-900 hover:to-primary-800 dark:hover:from-primary-500 dark:hover:to-primary-600 text-white rounded-2xl font-semibold transition-all duration-305 shadow-xl shadow-primary-950/20 dark:shadow-primary-900/30 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                {t('hero.explore')}
                <ArrowRight size={20} className={`transition-transform duration-300 group-hover:translate-x-1 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </a>
              <a
                href="#about"
                className="inline-flex justify-center items-center gap-2.5 px-8 py-4 bg-white/70 dark:bg-slate-900/40 backdrop-blur-sm text-gray-800 dark:text-gray-100 border border-gray-200/80 dark:border-slate-800/80 rounded-2xl font-semibold transition-all duration-305 hover:bg-gray-50 dark:hover:bg-slate-850 hover:border-gray-300 dark:hover:border-slate-700 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500/40"
              >
                {t('hero.learnMore')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
