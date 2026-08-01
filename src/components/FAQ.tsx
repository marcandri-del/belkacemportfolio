import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const { t, dir } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = t('faq.items') || [];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-[#01013a] transition-colors duration-300 relative overflow-hidden">
      {/* Absolute deco blur */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-30">
        <div className={`absolute -top-40 ${dir === 'rtl' ? '-left-40' : '-right-40'} w-96 h-96 bg-primary-100 dark:bg-primary-950/20 rounded-full blur-3xl`} />
        <div className={`absolute -bottom-40 ${dir === 'rtl' ? '-right-40' : '-left-40'} w-96 h-96 bg-primary-200 dark:bg-primary-900/10 rounded-full blur-3xl`} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary-600 dark:text-primary-400 uppercase mb-3 transition-colors">
            {t('faq.sectionTitle')}
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4 transition-colors">
            {t('faq.title')}
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
            {t('faq.description')}
          </p>
        </div>

        <div className="space-y-4" id="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-gray-50/50 dark:bg-slate-900/40 backdrop-blur-sm border border-gray-100 dark:border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary-150 dark:hover:border-primary-900/60"
                id={`faq-item-${index}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}
                  aria-expanded={isOpen}
                  id={`faq-button-${index}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 rounded-xl shrink-0">
                      <HelpCircle size={20} />
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white text-lg md:text-xl transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 p-1 rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-slate-800 shrink-0"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-slate-800/60 text-gray-600 dark:text-gray-300 leading-relaxed text-base md:text-lg">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
