import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BookOpen, Search, Filter } from 'lucide-react';
import { fetchArticles } from '../features/blog/blogSlice';
import ArticleCard from '../components/common/ArticleCard';
import Spinner from '../components/ui/Spinner';

const BlogPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { list: articles, loading } = useSelector((s) => s.blog);

  useEffect(() => {
    dispatch(fetchArticles());
  }, [dispatch]);

  const up = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <>
      <Helmet>
        <title>Blog – TOPEX Texnikumi</title>
        <meta name="description" content="TOPEX Texnikumi yangiliklari, foydali maqolalar va o'quv markazimiz hayoti haqida xabarlar." />
      </Helmet>

      <div className="bg-[#F8FAFF] min-h-screen pb-20">
        {/* Header */}
        <section className="bg-navy pt-16 pb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-coral/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4"></div>
          
          <div className="wrap relative z-10 text-center">
            <motion.h1 {...up} className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
              Bizning <span className="text-blue">Blog</span>
            </motion.h1>
            <motion.p 
              {...up} 
              transition={{ delay: 0.1 }}
              className="text-white/60 text-lg max-w-2xl mx-auto"
            >
              Ta'lim sohasidagi yangiliklar, foydali maslahatlar va texnikumimizdagi so'nggi voqealar bilan tanishing.
            </motion.p>
          </div>
        </section>

        {/* Content */}
        <div className="wrap -mt-12 relative z-20">
          {loading ? (
            <div className="bg-white rounded-[2rem] shadow-xl p-20 flex justify-center border border-gray-100">
              <Spinner size="lg" />
            </div>
          ) : articles.length === 0 ? (
            <div className="bg-white rounded-[2rem] shadow-xl p-20 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen size={32} className="text-gray-300" />
              </div>
              <h3 className="text-navy font-bold text-xl mb-2">Maqolalar topilmadi</h3>
              <p className="text-gray-400">Tez orada yangi maqolalar qo'shiladi.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((a, i) => (
                <ArticleCard key={a._id} article={a} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogPage;
