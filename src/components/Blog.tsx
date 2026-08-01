import { motion } from 'motion/react';
import { FileText, Gavel, BookOpen, Cpu } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Blog() {
  const { t, dir } = useLanguage();

  const topics = [
    { icon: <FileText size={24} />, title: t('blog.t1') },
    { icon: <Gavel size={24} />, title: t('blog.t2') },
    { icon: <BookOpen size={24} />, title: t('blog.t3') },
    { icon: <Cpu size={24} />, title: t('blog.t4') },
  ];

  return (
    <section id="blog" className="py-24 bg-primary-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-200 text-sm font-medium mb-6 border border-white/20">
              {t('blog.comingSoon')}
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
              {t('blog.title')}
            </h2>
            <p className="text-lg text-primary-100 mb-8 max-w-lg leading-relaxed">
              {t('blog.description')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topics.map((topic, index) => (
                <div key={index} className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/10">
                  <div className="text-primary-300">
                    {topic.icon}
                  </div>
                  <span className="font-medium">{topic.title}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl transform rotate-3">
              <div className="w-full h-48 bg-white/5 rounded-xl mb-6 animate-pulse"></div>
              <div className="w-3/4 h-6 bg-white/10 rounded mb-4 animate-pulse"></div>
              <div className="w-full h-4 bg-white/5 rounded mb-2 animate-pulse"></div>
              <div className="w-5/6 h-4 bg-white/5 rounded animate-pulse"></div>
            </div>
            <div className={`absolute -bottom-6 ${dir === 'rtl' ? '-right-6' : '-left-6'} bg-white text-gray-900 p-6 rounded-xl shadow-xl transform ${dir === 'rtl' ? 'rotate-6' : '-rotate-6'}`}>
              <p className="font-serif font-bold text-xl mb-1">{t('blog.subscribe')}</p>
              <p className="text-sm text-gray-500">{t('blog.subscribeDesc')}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
