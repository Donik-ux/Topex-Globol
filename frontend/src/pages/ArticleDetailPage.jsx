import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Clock, Eye, Calendar } from 'lucide-react';
import { fetchArticleBySlug } from '../features/blog/blogSlice';
import Spinner from '../components/ui/Spinner';

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { current: article, loading } = useSelector((s) => s.blog);

  useEffect(() => {
    dispatch(fetchArticleBySlug(slug));
  }, [slug, dispatch]);

  if (loading) return <div className="flex justify-center py-32"><Spinner size="lg" /></div>;
  if (!article) return <div className="text-center py-32 text-accent">Article not found</div>;

  return (
    <>
      <Helmet>
        <title>{article.seo?.metaTitle || article.title} – TOPEX Blog</title>
        <meta name="description" content={article.seo?.metaDescription || article.excerpt} />
        {article.seo?.ogImage && <meta property="og:image" content={article.seo.ogImage} />}
      </Helmet>

      <div className="page-container py-12 max-w-4xl mx-auto">
        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {article.thumbnail && (
            <div className="h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
              <img src={article.thumbnail} alt={article.title} className="w-full h-full object-cover" />
            </div>
          )}

          {article.tags?.length > 0 && (
            <div className="flex gap-2 mb-4">
              {article.tags.map((tag) => (
                <span key={tag} className="text-sm text-secondary font-medium"># {tag}</span>
              ))}
            </div>
          )}

          <h1 className="text-4xl md:text-5xl font-black text-surface leading-tight mb-6">{article.title}</h1>

          <div className="flex items-center gap-5 text-accent text-sm mb-8 pb-8 border-b border-white/10">
            {article.author && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-semibold">
                  {article.author.avatar
                    ? <img src={article.author.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                    : article.author.name?.[0]}
                </div>
                <span>{article.author.name}</span>
              </div>
            )}
            <span className="flex items-center gap-1"><Clock size={14} /> {article.readTime} min read</span>
            <span className="flex items-center gap-1"><Eye size={14} /> {article.viewCount} views</span>
            {article.publishedAt && (
              <span className="flex items-center gap-1">
                <Calendar size={14} /> {new Date(article.publishedAt).toLocaleDateString()}
              </span>
            )}
          </div>

          <div className="prose prose-invert prose-lg max-w-none text-accent leading-relaxed whitespace-pre-wrap">
            {article.content}
          </div>
        </motion.article>
      </div>
    </>
  );
};

export default ArticleDetailPage;
