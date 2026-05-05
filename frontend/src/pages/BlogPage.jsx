import { useEffect, useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ChevronLeft, ChevronRight, Film } from 'lucide-react';
import api from '../services/api';

const API_URL = import.meta.env.VITE_API_URL || '';

const STATIC_VIDEOS = [
  { _id: 'v1', title: 'Amaliy darslar',  url: '/assets/images/AQM2loG1aPrNuG2FTRwfoI0IVFG5Q0Sj3Ru3sDUJa8MTtZGtFt3NfdibVyfBr08.mp4' },
  { _id: 'v2', title: 'Tadbirlar',        url: '/assets/images/AQNVohQJLVps32Fjk5QM6GotJ1A2VROgEZbGgigO7EqoawCIRlrzwPEblUpONxr.mp4' },
  { _id: 'v3', title: 'Oromgoh',          url: '/assets/images/AQOg3sZQMrzC4wXOlnIa_Q4_3rhnd0iUd1hCvLkg_e5XHST8RTuI_ycE8hdNHSa.mp4' },
  { _id: 'v4', title: 'Dars jarayoni',   url: '/assets/images/AQPNyI22OTZPaXj3NUGSKD3kFs6bzqdxkodds_uuUV0Lwq0eDy_WaArlTHUMil96DCvNrrnHjCT.mp4' },
  { _id: 'v5', title: 'Bitiruv kechasi', url: '/assets/images/AQPTt2KL3eeR5E_oD0skwnKQNJposlGgzp0MHWhSu2_2znBnZoj98qXDJk8cqrf.mp4' },
];

const resolveUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http') || url.startsWith('/assets')) return url;
  return `${API_URL}${url}`;
};

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: 'easeOut', delay },
});

/* ─── VideoCard ─────────────────────────────────────────── */
const VideoCard = ({ vid, index, onClick, featured = false }) => {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const src = resolveUrl(vid.url || vid.src || '');

  return (
    <motion.div
      {...up(index * 0.07)}
      onMouseEnter={() => { setHovered(true); ref.current?.play(); }}
      onMouseLeave={() => { setHovered(false); if (ref.current) { ref.current.pause(); ref.current.currentTime = 0; } }}
      onClick={onClick}
      className={`group relative overflow-hidden cursor-pointer rounded-[2rem] bg-navy
                  ${featured ? 'aspect-[16/7] md:aspect-[21/8]' : 'aspect-[4/5]'}
                  shadow-xl hover:shadow-2xl hover:shadow-blue/20 transition-shadow duration-500`}
    >
      {/* Index badge */}
      <div className="absolute top-5 left-5 z-20 w-9 h-9 rounded-xl bg-black/30 backdrop-blur-md
                      border border-white/10 flex items-center justify-center">
        <span className="text-white/60 text-xs font-black">{String(index + 1).padStart(2, '0')}</span>
      </div>

      {/* Featured badge */}
      {featured && (
        <div className="absolute top-5 right-5 z-20 px-3 py-1.5 rounded-full text-[10px] font-black
                        uppercase tracking-widest bg-coral/20 text-coral border border-coral/30 backdrop-blur-md">
          Tavsiya etilgan
        </div>
      )}

      {/* Video */}
      <video
        ref={ref}
        src={src}
        className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
        style={{ transform: hovered ? 'scale(1)' : 'scale(1.06)', opacity: hovered ? 0.85 : 0.55 }}
        muted loop playsInline
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent z-10" />

      {/* Hover blue tint */}
      {hovered && (
        <div className="absolute inset-0 z-10 bg-blue/5 transition-opacity duration-500" />
      )}

      {/* Play button */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="flex items-center justify-center rounded-full transition-all duration-500"
          style={{
            width: featured ? 72 : 60,
            height: featured ? 72 : 60,
            background: hovered ? 'rgba(59,130,246,0.3)' : 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(14px)',
            border: hovered ? '1.5px solid rgba(59,130,246,0.6)' : '1.5px solid rgba(255,255,255,0.2)',
            boxShadow: hovered ? '0 0 36px rgba(59,130,246,0.5)' : 'none',
            transform: hovered ? 'scale(1.12)' : 'scale(1)',
          }}>
          <Play className="text-white fill-white" style={{ marginLeft: 3 }} size={featured ? 30 : 24} />
        </div>
      </div>

      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-8">
        <p className={`text-white font-black leading-tight tracking-tight ${featured ? 'text-2xl md:text-3xl' : 'text-[17px] md:text-xl'}`}>
          {vid.title}
        </p>
        <p className="text-white/40 text-[10px] mt-2 uppercase tracking-[0.18em] font-bold">Topex Hayoti</p>
      </div>
    </motion.div>
  );
};

/* ─── Page ───────────────────────────────────────────────── */
const BlogPage = () => {
  const [videos, setVideos]       = useState(STATIC_VIDEOS);
  const [activeIdx, setActiveIdx] = useState(null);
  const [settings, setSettings]   = useState(null);

  useEffect(() => {
    api.get('/home-videos').then(r => {
      const data = r.data.data;
      if (Array.isArray(data) && data.length > 0) setVideos(data);
    }).catch(() => {});
    api.get('/settings').then(r => { if (r.data.data) setSettings(r.data.data); }).catch(() => {});
  }, []);

  /* Keyboard navigation */
  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape')     setActiveIdx(null);
      if (e.key === 'ArrowLeft')  setActiveIdx(i => Math.max(0, i - 1));
      if (e.key === 'ArrowRight') setActiveIdx(i => Math.min(videos.length - 1, i + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, videos.length]);

  const heroTitle    = settings?.blogHeroTitle    || 'Bizning Videolar';
  const heroSubtitle = settings?.blogHeroSubtitle || "Topex Texnikumidagi amaliy darslar, tadbirlar va hayot lavhalaridan eng sara videolar.";
  const activeVid    = activeIdx !== null ? videos[activeIdx] : null;
  const featured     = videos[0];
  const grid         = videos.slice(1);

  return (
    <>
      <Helmet>
        <title>Videolar – TOPEX Texnikumi</title>
        <meta name="description" content="Topex texnikumidagi darslar, tadbirlar va hayot lavhalaridan videolar." />
      </Helmet>

      {/* ── Hero ── */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        {/* Background photo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${settings?.blogHeroImage || '/assets/images/DSC01036.jpg'}')` }}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy/90" />
        {/* Subtle blue glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-coral/10 rounded-full blur-[100px]" />

        <div className="wrap relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 backdrop-blur-md
                            border border-white/15 rounded-full px-4 py-2 text-sm font-semibold mb-6">
              <Film size={15} /> Video Galereya
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-6 drop-shadow-lg">
              {heroTitle}
            </h1>
            <p className="text-white/65 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              {heroSubtitle}
            </p>
            <div className="mt-8 inline-flex items-center gap-2.5 text-white/40 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-blue inline-block animate-pulse" />
              {videos.length} ta video mavjud
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Video Grid ── */}
      <section className="sec bg-white">
        <div className="wrap space-y-6">

          {videos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center">
                <Film size={28} className="text-gray-300" />
              </div>
              <p className="text-gray-400 font-semibold">Videolar topilmadi</p>
            </div>
          ) : (
            <>
              {/* Featured */}
              {featured && (
                <VideoCard vid={featured} index={0} onClick={() => setActiveIdx(0)} featured />
              )}

              {/* Grid */}
              {grid.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {grid.map((vid, i) => (
                    <VideoCard
                      key={vid._id || i}
                      vid={vid}
                      index={i + 1}
                      onClick={() => setActiveIdx(i + 1)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── Fullscreen Modal ── */}
      <AnimatePresence>
        {activeVid && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[200] flex items-center justify-center"
            style={{ background: 'rgba(3,4,12,0.97)', backdropFilter: 'blur(20px)' }}
            onClick={() => setActiveIdx(null)}
          >
            {/* Close */}
            <button
              onClick={() => setActiveIdx(null)}
              className="absolute top-5 right-5 z-30 w-11 h-11 rounded-full flex items-center
                         justify-center text-white/60 hover:text-white transition-all"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <X size={19} />
            </button>

            {/* Prev */}
            <AnimatePresence>
              {activeIdx > 0 && (
                <motion.button
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                  onClick={e => { e.stopPropagation(); setActiveIdx(i => i - 1); }}
                  className="absolute left-4 md:left-7 z-30 w-12 h-12 rounded-full flex items-center
                             justify-center text-white/60 hover:text-white transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <ChevronLeft size={22} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Next */}
            <AnimatePresence>
              {activeIdx < videos.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                  onClick={e => { e.stopPropagation(); setActiveIdx(i => i + 1); }}
                  className="absolute right-4 md:right-7 z-30 w-12 h-12 rounded-full flex items-center
                             justify-center text-white/60 hover:text-white transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <ChevronRight size={22} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Player */}
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="w-full max-w-5xl px-4 md:px-16 flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              {/* Counter */}
              <div className="flex items-center justify-between mb-4 px-1">
                <span className="text-xs font-black tracking-[0.15em] uppercase text-white/25">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(videos.length).padStart(2, '0')}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-white/15 hidden md:block">
                  ← → navigatsiya · Esc — yopish
                </span>
              </div>

              {/* Video player */}
              <div className="w-full rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(59,130,246,0.15)', boxShadow: '0 0 80px rgba(59,130,246,0.12), 0 40px 80px rgba(0,0,0,0.6)' }}>
                <video
                  key={activeVid._id}
                  src={resolveUrl(activeVid.url || activeVid.src || '')}
                  className="w-full bg-black block"
                  style={{ maxHeight: '68vh' }}
                  controls
                  autoPlay
                />
              </div>

              {/* Title */}
              <div className="mt-6 text-center">
                <h2 className="text-white text-2xl md:text-3xl font-black tracking-tight">{activeVid.title}</h2>
                <p className="text-[11px] mt-2 uppercase tracking-[0.2em] font-bold text-white/25">
                  Topex Texnikumi
                </p>
              </div>

              {/* Dot nav */}
              <div className="flex justify-center items-center gap-2 mt-6">
                {videos.map((_, i) => (
                  <button
                    key={i}
                    onClick={e => { e.stopPropagation(); setActiveIdx(i); }}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === activeIdx ? 24 : 8,
                      height: 8,
                      background: i === activeIdx ? '#3b82f6' : 'rgba(255,255,255,0.15)',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default BlogPage;
