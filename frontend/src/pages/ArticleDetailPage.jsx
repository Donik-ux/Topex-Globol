import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Clock, Eye, Calendar } from 'lucide-react';
import { fetchArticleBySlug, clearCurrentArticle } from '../features/blog/blogSlice';
import Spinner from '../components/ui/Spinner';

const API_URL = import.meta.env.VITE_API_URL || '';

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { current: article, loading } = useSelector((s) => s.blog);

  useEffect(() => {
    dispatch(fetchArticleBySlug(slug));
    return () => {
      dispatch(clearCurrentArticle());
    };
  }, [slug, dispatch]);

  if (loading) return <div className="flex justify-center py-32"><Spinner size="lg" /></div>;
  if (!article || !article.article) return <div className="text-center py-32 text-accent">Maqola topilmadi</div>;

  const data = article.article;

  return (
    <>
      <Helmet>
        <title>{data.seo?.metaTitle || data.title} – TOPEX Blog</title>
        <meta name="description" content={data.seo?.metaDescription || data.excerpt} />
        {data.seo?.ogImage && <meta property="og:image" content={data.seo.ogImage} />}
      </Helmet>

      <div className="page-container py-12 max-w-4xl mx-auto">
        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {data.image && (
            <div className="h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
              <img src={data.image.startsWith('/uploads') ? `${API_URL}${data.image}` : data.image} alt={data.title} className="w-full h-full object-cover" />
            </div>
          )}

          {data.tags?.length > 0 && (
            <div className="flex gap-2 mb-4">
              {data.tags.map((tag) => (
                <span key={tag} className="text-sm text-secondary font-medium"># {tag}</span>
              ))}
            </div>
          )}

          <h1 className="text-4xl md:text-5xl font-black text-surface leading-tight mb-6">{data.title}</h1>

          <div className="flex items-center gap-5 text-accent text-sm mb-8 pb-8 border-b border-white/10">
            {data.author && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-semibold">
                  {data.author.avatar
                    ? <img src={data.author.avatar.startsWith('/uploads') ? `${API_URL}${data.author.avatar}` : data.author.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                    : data.author.name?.[0]}
                </div>
                <span>{data.author.name}</span>
              </div>
            )}
            <span className="flex items-center gap-1"><Clock size={14} /> {data.readTime || 5} min read</span>
            <span className="flex items-center gap-1"><Eye size={14} /> {data.views || 0} views</span>
            {data.publishedAt && (
              <span className="flex items-center gap-1">
                <Calendar size={14} /> {new Date(data.publishedAt).toLocaleDateString()}
              </span>
            )}
          </div>

          <div
            className="prose prose-invert prose-lg max-w-none text-accent leading-relaxed"
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        </motion.article>
      </div>
    </>
  );
};

export default ArticleDetailPage;
