import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, CheckCircle2, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ProjectFeedback from './ProjectFeedback';

interface Project {
  id: string;
  badge: string;
  name: string;
  desc: string;
  features: string[];
  link: string;
  image: string;
}

export default function Portfolio() {
  const { t, language } = useLanguage();
  const projects: Project[] = t('portfolio.projects') || [];
  const [expandedFeedbackId, setExpandedFeedbackId] = useState<string | null>(null);

  return (
    <section id="portfolio" className="py-24 bg-gray-50 dark:bg-[#020249] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary-600 dark:text-primary-400 uppercase mb-3 transition-colors">{t('portfolio.sectionTitle')}</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4 transition-colors">
            {t('portfolio.title')}
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 transition-colors">
            {t('portfolio.description')}
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-slate-800 flex flex-col transition-all"
            >
              <div className={`flex flex-col ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } transition-colors`}>
                <div className="lg:w-1/2 relative bg-gray-100 dark:bg-slate-800 transition-colors">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover min-h-[350px] max-h-[500px]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
                    <span className="bg-white/90 dark:bg-slate-900/90 backdrop-blur text-gray-900 dark:text-white text-sm font-bold px-4 py-2 rounded-full transition-colors">
                      {project.badge}
                    </span>
                  </div>
                </div>
                
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-5xl font-serif text-primary-200 dark:text-primary-800 font-bold transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors">{project.name}</h4>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed transition-colors">
                    {project.desc}
                  </p>

                  <div className="mb-8">
                    <h5 className="font-semibold text-gray-900 dark:text-white mb-4 transition-colors">{t('portfolio.featuresTitle')}</h5>
                    <ul className="space-y-3">
                      {project.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-3 text-gray-600 dark:text-gray-300 transition-colors">
                          <CheckCircle2 className="text-primary-500 dark:text-primary-400 shrink-0 mt-0.5" size={20} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gray-950 dark:bg-primary-600 text-white rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-primary-500 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      {t('portfolio.visit')}
                      <ExternalLink size={18} />
                    </a>

                    <button
                      onClick={() => setExpandedFeedbackId(expandedFeedbackId === project.id ? null : project.id)}
                      className={`inline-flex items-center gap-2 px-6 py-3 border font-medium rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                        expandedFeedbackId === project.id
                          ? 'border-primary-500 bg-primary-50/50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300 dark:border-primary-500'
                          : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700 dark:border-slate-800 dark:bg-slate-900 dark:text-gray-300 dark:hover:bg-slate-800/80'
                      }`}
                    >
                      <MessageSquare size={18} />
                      {language === 'ar' ? 'الآراء والتقييمات' : 'Reviews & Feedback'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive Rating & User Feedback Interface */}
              <AnimatePresence initial={false}>
                {expandedFeedbackId === project.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <ProjectFeedback projectId={project.id} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
