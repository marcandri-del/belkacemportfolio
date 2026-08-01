import { ContainerScroll } from './ui/container-scroll-animation';
import { Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const { t } = useLanguage();
  
  // We get the reviews array from translations, but we need to merge it with the images
  const translatedReviews = t('services.reviews') as any[];
  
  const reviews = translatedReviews.map((review, index) => {
    const images = [
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150&h=150",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
    ];
    return {
      ...review,
      rating: 5,
      image: images[index % images.length]
    };
  });

  return (
    <section id="services" className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm transition-colors duration-300 overflow-hidden">
      <div className="flex flex-col overflow-hidden">
        <ContainerScroll
          titleComponent={
            <>
              <h2 className="text-sm font-bold tracking-widest text-primary-600 dark:text-primary-400 uppercase mb-3 transition-colors">
                {t('services.sectionTitle')}
              </h2>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-8 transition-colors">
                {t('services.title1')} <br />
                <span className="text-5xl md:text-7xl font-bold mt-2 inline-block leading-none text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-900 dark:from-primary-400 dark:to-primary-200">
                  {t('services.title2')}
                </span>
              </h1>
            </>
          }
        >
          <div className="h-full w-full p-4 md:p-8 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
              {reviews.map((review, idx) => (
                <div 
                  key={idx}
                  className="group bg-white dark:bg-slate-800/50 p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-slate-700/50 hover:border-primary-200 dark:hover:border-primary-800/50 hover:shadow-xl hover:shadow-primary-900/5 dark:hover:shadow-primary-900/20 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary-400 blur-md opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                      <img 
                        src={review.image} 
                        alt={review.name} 
                        className="relative w-14 h-14 rounded-full object-cover border-2 border-white dark:border-slate-800 shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">{review.name}</h4>
                      <p className="text-sm font-medium text-primary-600 dark:text-primary-400">{review.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400 drop-shadow-sm" />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed flex-grow italic">
                    "{review.content}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ContainerScroll>
      </div>
    </section>
  );
}
