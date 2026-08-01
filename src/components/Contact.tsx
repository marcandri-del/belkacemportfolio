import { motion } from 'motion/react';
import { Linkedin, Instagram, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Contact() {
  const { t, dir } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-gray-50/40 dark:bg-[#020249]/40 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row transition-colors">
          
          <div className="md:w-1/2 bg-primary-900 text-white p-12 flex flex-col justify-between relative overflow-hidden">
            <div className={`absolute top-0 ${dir === 'rtl' ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'} w-64 h-64 bg-primary-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-y-1/2`}></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-serif font-bold mb-4">{t('contact.sectionTitle')}</h3>
              <p className="text-primary-100 mb-12">
                {t('contact.description')}
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-primary-200" />
                  </div>
                  <div>
                    <p className="text-sm text-primary-200">{t('contact.location')}</p>
                    <p className="font-medium">{t('contact.locationValue')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-12 border-t border-white/10">
              <p className="text-sm text-primary-200 mb-4">{t('contact.social')}</p>
              <div className="flex gap-4">
                <a 
                  href="https://www.linkedin.com/in/belkacem-hireche-116774359" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-primary-900 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="https://www.instagram.com/islamhrh/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-primary-900 transition-colors"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 p-12">
            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 transition-colors">{t('contact.formTitle')}</h4>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors">{t('contact.name')}</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-gray-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 text-gray-900 dark:text-white"
                  placeholder={t('contact.namePlaceholder')}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors">{t('contact.email')}</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-gray-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 text-gray-900 dark:text-white"
                  placeholder={t('contact.emailPlaceholder')}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors">{t('contact.message')}</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-gray-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 text-gray-900 dark:text-white resize-none"
                  placeholder={t('contact.messagePlaceholder')}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-3 px-6 bg-gray-900 dark:bg-primary-600 text-white rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-primary-500 transition-colors flex items-center justify-center gap-2"
              >
                {t('contact.send')}
                <Mail size={18} className={dir === 'rtl' ? 'rotate-180' : ''} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
