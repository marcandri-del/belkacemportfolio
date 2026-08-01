import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Send, User, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

interface ProjectFeedbackProps {
  projectId: string;
}

const DEFAULT_REVIEWS: Record<string, Record<string, Review[]>> = {
  'dz-law-hub': {
    en: [
      { id: '1', name: 'Youssef El-Djazairi', rating: 5, comment: 'Phenomenal resource for Algerian law. The administrative law summaries are extremely helpful!', date: '2026-05-12' },
      { id: '2', name: 'Amine Ben', rating: 5, comment: 'Saves so much reading time. Perfect interface and lovely layout.', date: '2026-05-18' }
    ],
    ar: [
      { id: '1', name: 'يوسف الجزائري', rating: 5, comment: 'منصة ممتازة جداً ومفيدة لمراجعة مواد القانون الإداري والدستوري بأسلوب سلس ومقنن عالي التنظيم.', date: '2026-05-12' },
      { id: '2', name: 'أمين بن سالم', rating: 5, comment: 'أفضل مرجع رقمي لطلبة الحقوق حالياً. التلخيصات دقيقة ومباشرة وتدعم التركيز.', date: '2026-05-18' }
    ]
  },
  'lawyer-app': {
    en: [
      { id: '1', name: 'Counsel Salem', rating: 5, comment: 'Perfect flow for managing active client consultations. The calendar task board is extremely tidy!', date: '2026-05-14' },
      { id: '2', name: 'Dounia R.', rating: 4, comment: 'Highly dynamic. Has helped our small office organize timeline-sensitive court files much more efficiently.', date: '2026-05-20' }
    ],
    ar: [
      { id: '1', name: 'المستشار سالم', rating: 5, comment: 'تطبيق رائع بحق، يسرع إدارة استشارات الموكلين اليومية وأرفدنا بجدولة فائقة الذكاء لمتابعة الجلسات.', date: '2026-05-14' },
      { id: '2', name: 'دنيا ربيعي', rating: 4, comment: 'سلس ومبني بإتقان. ساعد فريق مكتبنا في متابعة الملفات وتاريخ الجلسات دون تفويت المواعيد المهمة.', date: '2026-05-20' }
    ]
  }
};

export default function ProjectFeedback({ projectId }: ProjectFeedbackProps) {
  const { language, dir } = useLanguage();
  const isAr = language === 'ar';

  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [isFormVisible, setIsFormVisible] = useState(false);

  // Load reviews on mount
  useEffect(() => {
    const stored = localStorage.getItem(`tech4law_feedback_${projectId}`);
    if (stored) {
      try {
        setReviews(JSON.parse(stored));
      } catch (err) {
        setReviews(DEFAULT_REVIEWS[projectId]?.[language] || DEFAULT_REVIEWS[projectId]?.['en'] || []);
      }
    } else {
      const initial = DEFAULT_REVIEWS[projectId]?.[language] || DEFAULT_REVIEWS[projectId]?.['en'] || [];
      setReviews(initial);
      localStorage.setItem(`tech4law_feedback_${projectId}`, JSON.stringify(initial));
    }
  }, [projectId, language]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0]
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem(`tech4law_feedback_${projectId}`, JSON.stringify(updated));

    // Reset fields
    setName('');
    setRating(5);
    setComment('');
    setIsFormVisible(false);
  };

  const handleClearReview = (id: string) => {
    const filtered = reviews.filter(r => r.id !== id);
    setReviews(filtered);
    localStorage.setItem(`tech4law_feedback_${projectId}`, JSON.stringify(filtered));
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0';

  // Labels Object
  const labels = {
    avgRating: isAr ? 'متوسط التقييم' : 'Average Rating',
    basedOn: isAr ? 'بناءً على تلقي' : 'based on',
    reviewsCount: isAr ? 'تقييمات' : 'reviews',
    writeReview: isAr ? 'أضف تقييمك ورأيك' : 'Submit Your Feedback',
    yourName: isAr ? 'الاسم الكريم' : 'Your Name',
    yourComment: isAr ? 'رأيك أو انطباعك' : 'Your Review / Feedback',
    cancel: isAr ? 'إلغاء' : 'Cancel',
    submit: isAr ? 'إرسال التقييم' : 'Send Review',
    placeholderName: isAr ? 'مثال: بلقاسم حيرش' : 'e.g., Belkacem Hireche',
    placeholderComment: isAr ? 'اكتب رأيك الصادق هنا...' : 'Share your honest experience...',
    userFeedback: isAr ? 'تقييمات مجتمع المستفيدين' : 'Community Feedback',
    noFeedback: isAr ? 'لا توجد تقييمات مكتوبة بعد. كن الأول لمشاركة رأيك!' : 'No reviews recorded yet. Be the first to add feedback!',
  };

  return (
    <div className="border-t border-gray-100 dark:border-slate-800 bg-gray-50/30 dark:bg-slate-950/20 p-6 md:p-8" id={`feedback-panel-${projectId}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h4 className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white transition-colors">
            <MessageSquare className="text-primary-600 dark:text-primary-400 size-5" />
            {labels.userFeedback} ({reviews.length})
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {labels.basedOn} {reviews.length} {labels.reviewsCount}
          </p>
        </div>

        {/* Average Badge */}
        <div className="flex items-center gap-4 bg-white dark:bg-slate-900 px-5 py-3 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm shrink-0">
          <div className="text-center">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{averageRating}</span>
            <span className="text-xs text-gray-400 block mt-0.5">{labels.avgRating}</span>
          </div>
          <div className="h-8 w-px bg-gray-100 dark:bg-slate-800"></div>
          <div className="flex flex-col gap-1">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={`fill-current ${
                    i < Math.round(Number(averageRating)) ? 'text-yellow-400' : 'text-gray-200 dark:text-slate-800'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400">{reviews.length} {labels.reviewsCount}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Write feedback form */}
        <div className="lg:col-span-5">
          {!isFormVisible ? (
            <button
              onClick={() => setIsFormVisible(true)}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 bg-primary-600 hover:bg-primary-500 hover:scale-[1.02] active:scale-[0.98] text-white font-semibold rounded-xl shadow-md cursor-pointer transition-all duration-300"
              id={`btn-open-feedback-form-${projectId}`}
            >
              <Star className="size-4 shrink-0 fill-current text-white" />
              {labels.writeReview}
            </button>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-lg space-y-4"
              id={`form-feedback-${projectId}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white text-base">
                  {labels.writeReview}
                </span>
                <button
                  type="button"
                  onClick={() => setIsFormVisible(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-sm focus:outline-none cursor-pointer"
                >
                  {labels.cancel}
                </button>
              </div>

              {/* Star Input */}
              <div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      className="p-1 text-gray-300 hover:text-yellow-400 transition-colors cursor-pointer"
                    >
                      <Star
                        size={24}
                        className={`transition-all duration-150 ${
                          star <= (hoverRating ?? rating)
                            ? 'text-yellow-400 fill-current scale-110'
                            : 'text-gray-300 dark:text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Name field */}
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2" htmlFor={`name-input-${projectId}`}>
                  {labels.yourName}
                </label>
                <input
                  id={`name-input-${projectId}`}
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={labels.placeholderName}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-150 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-sm"
                />
              </div>

              {/* Comment field */}
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2" htmlFor={`comment-input-${projectId}`}>
                  {labels.yourComment}
                </label>
                <textarea
                  id={`comment-input-${projectId}`}
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={labels.placeholderComment}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-150 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gray-900 dark:bg-primary-600 hover:bg-gray-800 dark:hover:bg-primary-500 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                id={`btn-submit-review-${projectId}`}
              >
                <Send size={14} className={dir === 'rtl' ? 'rotate-180' : ''} />
                {labels.submit}
              </button>
            </motion.form>
          )}
        </div>

        {/* Existing Reviews List */}
        <div className="lg:col-span-7 space-y-4 max-h-[380px] overflow-y-auto custom-scrollbar pr-2">
          {reviews.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-sm italic">{labels.noFeedback}</p>
          ) : (
            <AnimatePresence initial={false}>
              {reviews.map((rev) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, height: 0, scale: 0.95 }}
                  animate={{ opacity: 1, height: "auto", scale: 1 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/70 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800/60 p-5 rounded-2xl flex flex-col gap-3 group relative hover:border-primary-100 dark:hover:border-primary-950"
                  id={`review-item-${rev.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 flex items-center justify-center border border-primary-100 dark:border-primary-900/30">
                        <User size={14} />
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-900 dark:text-white text-sm">
                          {rev.name}
                        </h5>
                        <span className="text-xxs text-gray-400 font-mono block mt-0.5">
                          {rev.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-slate-950/60 px-2 py-1 rounded-lg">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={10}
                            className={`fill-current ${
                              i < rev.rating ? 'text-yellow-400' : 'text-gray-200 dark:text-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xxs font-bold text-gray-500 dark:text-gray-400">
                        {rev.rating}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-line italic">
                    "{rev.comment}"
                  </p>

                  {/* Allow user to clear their review easily since it is client side demo, just custom UI touch */}
                  <button
                    onClick={() => handleClearReview(rev.id)}
                    className="absolute bottom-4 right-4 md:opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-opacity p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                    title="Delete Review"
                    id={`btn-delete-review-${rev.id}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
