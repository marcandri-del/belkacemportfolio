import { Scale } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 dark:bg-[#020249] text-gray-300 py-12 border-t border-gray-800 dark:border-primary-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-white/10 p-2 rounded-lg text-white">
            <Scale size={24} />
          </div>
          <span className="font-serif font-bold text-2xl text-white tracking-tight">
            Tech4law
          </span>
        </div>
        
        <p className="font-serif italic text-lg mb-8 text-gray-400">
          {t('footer.quote')}
        </p>

        <div className="w-full h-px bg-gray-800 dark:bg-slate-800 mb-8 transition-colors"></div>

        <p className="text-sm text-gray-500">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}
