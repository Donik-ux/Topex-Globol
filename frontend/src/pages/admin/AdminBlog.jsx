import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { Plus, Edit, Trash2, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { fetchArticles, deleteArticle } from '../../features/blog/blogSlice';
import api from '../../services/api';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import { toast } from 'react-toastify';

const EMPTY_FORM = { title: '', content: '', excerpt: '', tags: '', isPublished: false };

const AdminBlog = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { list: articles, loading } = useSelector((s) => s.blog);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    dispatch(fetchArticles({ limit: 50 }));
  }, [dispatch]);

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setModal(true); };
  const openEdit = (article) => {
    setEditing(article._id);
    setForm({ title: article.title, content: article.content, excerpt: article.excerpt || '', tags: article.tags?.join(', ') || '', isPublished: article.isPublished });
    setModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    try {
      if (editing) {
        await api.put(`/blog/${editing}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Article updated!');
      } else {
        await api.post('/blog', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Article created!');
      }
      setModal(false);
      dispatch(fetchArticles({ limit: 50 }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    dispatch(deleteArticle(id));
  };

  const handlePublish = async (id) => {
    try {
      await api.patch(`/blog/${id}/publish`);
      dispatch(fetchArticles({ limit: 50 }));
    } catch (err) {
      toast.error('Failed');
    }
  };

  return (
    <>
      <Helmet><title>Blog – TOPEX Admin</title></Helmet>
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>~/admin/</span>
              <span className="font-mono text-sm font-semibold" style={{ color: '#3fb950' }}>blog</span>
            </div>
            <p className="font-mono text-xs" style={{ color: '#6e7681' }}>{articles.length} ta maqola</p>
          </div>
          <Button onClick={openCreate} size="sm"><Plus size={16} /> {t('admin.create')}</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Spinner size="lg" /></div>
        ) : (
          <div className="glass-card overflow-hidden">
            <table className="tm-table">
              <thead>
                <tr>
                  {['sarlavha', 'muallif', 'holat', 'ko\'rishlar', 'amal'].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr key={article._id}>
                    <td>
                      <p className="text-[13px] font-medium" style={{ color: '#e6edf3' }}>{article.title}</p>
                    </td>
                    <td className="muted text-[12px]">{article.author?.name}</td>
                    <td>
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px]"
                        style={article.isPublished
                          ? { background: '#0d2e1a', color: '#3fb950', border: '1px solid #23863630' }
                          : { background: '#21262d', color: '#6e7681', border: '1px solid #30363d' }}
                      >
                        {article.isPublished ? 'chop etilgan' : 'qoralama'}
                      </span>
                    </td>
                    <td className="muted font-mono text-[11px]">{article.viewCount}</td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handlePublish(article._id)}
                          className="p-1.5 rounded transition-colors"
                          title={article.isPublished ? 'Yashirish' : 'Chop etish'}
                          style={{ color: article.isPublished ? '#d29922' : '#3fb950' }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = article.isPublished ? 'rgba(210,153,34,0.1)' : 'rgba(63,185,80,0.1)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          {article.isPublished ? <EyeOff size={13} /> : <Eye size={13} />}
                        </button>
                        <a
                          href={`/blog/${article.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded transition-colors"
                          style={{ color: '#6e7681' }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#58a6ff'; e.currentTarget.style.background = 'rgba(88,166,255,0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
                          title="Saytda ko'rish"
                        >
                          <ExternalLink size={13} />
                        </a>
                        <button
                          onClick={() => openEdit(article)}
                          className="p-1.5 rounded transition-colors"
                          style={{ color: '#6e7681' }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#58a6ff'; e.currentTarget.style.background = 'rgba(88,166,255,0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(article._id)}
                          className="p-1.5 rounded transition-colors"
                          style={{ color: '#6e7681' }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#f85149'; e.currentTarget.style.background = 'rgba(248,81,73,0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Article' : 'Write Article'} size="xl">
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required minLength={5} />
          <div className="space-y-1">
            <label className="block text-sm font-medium text-accent">Content</label>
            <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={8} className="input-field resize-none" required minLength={50} />
          </div>
          <Input label="Excerpt (optional)" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} maxLength={500} />
          <Input label="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="javascript, react, tutorial" />
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="rounded" />
            <span className="text-accent text-sm">Publish immediately</span>
          </label>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => setModal(false)}>{t('common.cancel')}</Button>
            <Button type="submit" loading={saving}>{t('common.save')}</Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminBlog;
