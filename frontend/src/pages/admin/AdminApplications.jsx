import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import { ClipboardList, Phone, User, BookOpen, ChevronDown, Trash2, RefreshCw, MessageSquare } from 'lucide-react';
import { fetchAdminApplications } from '../../features/admin/adminSlice';
import api from '../../services/api';
import Spinner from '../../components/ui/Spinner';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { toast } from 'react-toastify';

const STATUS_CONFIG = {
  yangi:              { label: 'yangi',            color: '#58a6ff', bg: '#0d1e36' },
  ko_rib_chiqilmoqda: { label: 'ko\'rib chiqilmoqda', color: '#d29922', bg: '#2d2000' },
  qabul_qilindi:      { label: 'qabul qilindi',    color: '#3fb950', bg: '#0d2e1a' },
  rad_etildi:         { label: 'rad etildi',        color: '#f85149', bg: '#2d0f0e' },
};

const normalize = (s) => s?.replace(/'/g, '_').replace(/\s/g, '_') || s;

const StatusBadge = ({ status }) => {
  const key = normalize(status) || status;
  const cfg = STATUS_CONFIG[key] || STATUS_CONFIG[status] || { label: status, color: '#8b949e', bg: '#21262d' };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px] font-medium"
      style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}30` }}
    >
      {cfg.label}
    </span>
  );
};

const STATUSES = [
  { value: '', label: '── barchasi' },
  { value: 'yangi', label: 'yangi' },
  { value: "ko'rib_chiqilmoqda", label: "ko'rib chiqilmoqda" },
  { value: 'qabul_qilindi', label: 'qabul qilindi' },
  { value: 'rad_etildi', label: 'rad etildi' },
];

const AdminApplications = () => {
  const dispatch = useDispatch();
  const { applications, applicationsLoading } = useSelector((s) => s.admin);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterGrade, setFilterGrade] = useState('');
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    const params = {};
    if (filterStatus) params.status = filterStatus;
    if (filterGrade) params.grade = filterGrade;
    dispatch(fetchAdminApplications(params));
  };

  useEffect(() => { load(); }, [filterStatus, filterGrade]);

  const openDetail = (app) => {
    setSelected(app);
    setNewStatus(app.status);
    setNote(app.note || '');
    setModal(true);
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put(`/admin/applications/${selected._id}`, { status: newStatus, note });
      toast.success('Ariza holati yangilandi');
      setModal(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Arizani o'chirmoqchimisiz?")) return;
    try {
      await api.delete(`/admin/applications/${id}`);
      toast.success("Ariza o'chirildi");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    }
  };

  const list = applications || [];

  return (
    <>
      <Helmet><title>Arizalar – TOPEX Admin</title></Helmet>

      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>~/admin/</span>
              <span className="font-mono text-sm font-semibold" style={{ color: '#3fb950' }}>applications</span>
            </div>
            <p className="text-xs font-mono" style={{ color: '#6e7681' }}>
              {list.length} ta ariza topildi
            </p>
          </div>
          <button
            onClick={load}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs transition-colors"
            style={{ background: '#161b22', color: '#8b949e', border: '1px solid #21262d' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#e6edf3')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8b949e')}
          >
            <RefreshCw size={12} />
            yangilash
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>status:</span>
            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input-field pr-7 pl-2 py-1 font-mono text-[11px] appearance-none"
                style={{ minWidth: 160 }}
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#6e7681' }} />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>sinf:</span>
            <div className="relative">
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="input-field pr-7 pl-2 py-1 font-mono text-[11px] appearance-none"
                style={{ minWidth: 100 }}
              >
                <option value="">── barchasi</option>
                <option value="10">10-sinf</option>
                <option value="11">11-sinf</option>
              </select>
              <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#6e7681' }} />
            </div>
          </div>
        </div>

        {/* Table */}
        {applicationsLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : list.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 rounded-xl"
            style={{ background: '#161b22', border: '1px solid #21262d' }}
          >
            <ClipboardList size={32} style={{ color: '#484f58' }} className="mb-3" />
            <p className="font-mono text-sm" style={{ color: '#6e7681' }}>arizalar topilmadi</p>
          </div>
        ) : (
          <div className="glass-card overflow-hidden">
            <table className="tm-table">
              <thead>
                <tr>
                  <th>ism / telefon</th>
                  <th>sinf</th>
                  <th>kurs</th>
                  <th>holat</th>
                  <th>sana</th>
                  <th>amal</th>
                </tr>
              </thead>
              <tbody>
                {list.map((app) => (
                  <tr key={app._id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold"
                          style={{ background: '#1a3a2a', color: '#3fb950' }}
                        >
                          {app.fullName?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-[13px]" style={{ color: '#e6edf3' }}>{app.fullName}</p>
                          <p className="font-mono text-[10px] flex items-center gap-1" style={{ color: '#6e7681' }}>
                            <Phone size={9} />{app.phone}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="muted font-mono text-[11px]">{app.grade}-sinf</td>
                    <td className="muted text-[12px]">{app.course?.title || '—'}</td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="muted font-mono text-[10px]">
                      {new Date(app.createdAt).toLocaleDateString('uz-UZ')}
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openDetail(app)}
                          className="p-1.5 rounded transition-colors font-mono text-[10px] flex items-center gap-1"
                          style={{ color: '#58a6ff', background: 'rgba(88,166,255,0.08)', border: '1px solid rgba(88,166,255,0.2)' }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(88,166,255,0.15)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(88,166,255,0.08)')}
                        >
                          <MessageSquare size={11} />
                          ko'rish
                        </button>
                        <button
                          onClick={() => handleDelete(app._id)}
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

      {/* Detail Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Ariza tafsiloti" size="md">
        {selected && (
          <div className="space-y-5">
            {/* Info grid */}
            <div
              className="rounded-lg p-4 space-y-3"
              style={{ background: '#0d1117', border: '1px solid #21262d' }}
            >
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: '#484f58' }}>To'liq ism</p>
                  <p className="font-medium flex items-center gap-1.5" style={{ color: '#e6edf3' }}>
                    <User size={12} style={{ color: '#6e7681' }} />
                    {selected.fullName}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: '#484f58' }}>Telefon</p>
                  <p className="font-mono text-[12px] flex items-center gap-1.5" style={{ color: '#e6edf3' }}>
                    <Phone size={12} style={{ color: '#6e7681' }} />
                    {selected.phone}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: '#484f58' }}>Sinf</p>
                  <p style={{ color: '#d29922' }} className="font-mono text-sm">{selected.grade}-sinf</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: '#484f58' }}>Kurs</p>
                  <p className="flex items-center gap-1.5 text-sm" style={{ color: '#e6edf3' }}>
                    <BookOpen size={12} style={{ color: '#6e7681' }} />
                    {selected.course?.title || '—'}
                  </p>
                </div>
              </div>
              {selected.message && (
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: '#484f58' }}>Xabar</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#8b949e' }}>{selected.message}</p>
                </div>
              )}
            </div>

            {/* Update form */}
            <form onSubmit={handleUpdateStatus} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: '#6e7681' }}>
                  Holat o'zgartirish
                </label>
                <div className="relative">
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="input-field font-mono text-[12px] appearance-none pr-8"
                  >
                    <option value="yangi">yangi</option>
                    <option value="ko'rib_chiqilmoqda">ko'rib chiqilmoqda</option>
                    <option value="qabul_qilindi">qabul qilindi</option>
                    <option value="rad_etildi">rad etildi</option>
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#6e7681' }} />
                </div>
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: '#6e7681' }}>
                  Izoh (ixtiyoriy)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  className="input-field resize-none"
                  placeholder="Ariza haqida izoh..."
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="ghost" type="button" onClick={() => setModal(false)}>Bekor</Button>
                <Button type="submit" loading={saving}>Saqlash</Button>
              </div>
            </form>
          </div>
        )}
      </Modal>
    </>
  );
};

export default AdminApplications;
