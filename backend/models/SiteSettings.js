const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema({
  // ── Aloqa ──────────────────────────────────────────────
  phone:        { type: String, default: '+998 71 123 45 67' },
  phone2:       { type: String, default: '' },
  email:        { type: String, default: 'info@topex.uz' },
  address:      { type: String, default: 'Toshkent shahri' },
  workingHours: { type: String, default: 'Du-Sha: 8:00 - 18:00' },
  mapLink:      { type: String, default: '' },
  telegram:     { type: String, default: '' },
  instagram:    { type: String, default: '' },
  facebook:     { type: String, default: '' },
  youtube:      { type: String, default: '' },

  // ── Bosh sahifa — Hero ──────────────────────────────────
  heroTitle:    { type: String, default: "Kelajak kasbini bugun egallang — Repetitorsiz va Sifatli ta'lim!" },
  heroSubtitle: { type: String, default: "Topex Texnikumida zamonaviy yo'nalishlar, amaliy tajriba va oylik 2 000 000 so'mgacha stipendiya olish imkoniyati." },
  heroBtn:      { type: String, default: "Yo'nalishlarni ko'rish" },
  heroImage:    { type: String, default: '/assets/posts/smm-01.jpg' },
  footerDescription: { type: String, default: "Toshkent, Chilonzor tumanidagi zamonaviy xususiy texnikum. 10-11 sinflar. Sifatli ta'lim, tajribali o'qituvchilar." },
  heroBgImage:  { type: String, default: '/assets/images/DSC01093.jpg' },

  // ── Biz Haqimizda ───────────────────────────────────────
  aboutTitle:   { type: String, default: "Toshkentning zamonaviy xususiy texnikumi" },
  aboutText:    { type: String, default: "Topex texnikumi — Toshkent shahrining Chilonzor tumanida 2022-yildan beri faoliyat ko'rsatayotgan zamonaviy xususiy texnikum. Biz 600 dan ortiq o'quvchiga yuqori sifatli ta'lim berib kelmoqdamiz.\n\nTajribali pedagoglar jamoasi, zamonaviy sinf xonalar, individual yondashuv va olimpiadaga tayyorlash dasturlari orqali har bir o'quvchining potensialini ochib beramiz." },
  aboutImage:   { type: String, default: '/assets/posts/smm-03.jpg' },

  // ── Statistika ──────────────────────────────────────────
  statsStudents: { type: String, default: '600+' },
  statsBranches: { type: String, default: '3+' },
  statsTeachers: { type: String, default: '50+' },
  statsGrades:   { type: String, default: '10–11' },

  // ── Yo'nalishlar (barcha sahifalarda ishlatiladi) ───────
  subjects: {
    type: mongoose.Schema.Types.Mixed,
    default: [
      { id: 1, name: 'Dasturlash', desc: "Kod yozishdan tortib, murakkab tizimlar yaratishgacha.", duration: '2 yil', features: "Frontend & Backend, Mobil ilovalar, Portfolio yaratish", imgUrl: '/assets/images/DSC00827.jpg', iconName: 'Code' },
      { id: 2, name: 'Marketing va Agrobiznes', desc: "Zamonaviy savdo san'ati va agrar soha menejmenti.", duration: '2 yil', features: "SMM & Brending, Bozor tahlili, Eksport-import", imgUrl: '/assets/images/DSC00912.jpg', iconName: 'TrendingUp' },
      { id: 3, name: 'Kompyuter Grafikasi', desc: '3D modellashtirish, brending va vizual kontent.', duration: '2 yil', features: "Adobe Photoshop/Illustrator, 3D Blender, Motion dizayn", imgUrl: '/assets/images/DSC01093.jpg', iconName: 'Palette' },
      { id: 4, name: 'Bank Nazoratchisi', desc: 'Moliya tizimi xavfsizligi va audit mutaxassisi.', duration: '2 yil', features: "Kredit tahlili, Xavfsizlik tizimlari, Bank auditi", imgUrl: '/assets/famali-photo/DSC00875.jpg', iconName: 'ShieldCheck' },
      { id: 5, name: 'Mehmonxona Boshqaruvi', desc: "Xalqaro servis va mehmondo'stlik san'ati.", duration: '2 yil', features: "Service Management, Event planning, Xorijiy tillar", imgUrl: '/assets/famali-photo/DSC00954.jpg', iconName: 'Hotel' },
      { id: 6, name: 'Raqamli Axborotlar Analitigi', desc: "Ma'lumotlar tahlili va biznes-bashorat.", duration: '2 yil', features: "Big Data, Excel & SQL, Biznes strategiya", imgUrl: '/assets/famali-photo/DSC00955.jpg', iconName: 'BarChart3' },
      { id: 7, name: 'Laborant-Analitik', desc: 'Tibbiy va sanoat tahlillari ustasi.', duration: '2 yil', features: "Kimyoviy tahlil, Sanoat laboratoriyasi, Sifat nazorati", imgUrl: '/assets/famali-photo/DSC00964.jpg', iconName: 'FlaskConical' },
      { id: 8, name: "Dorivor O'simliklar Laboranti", desc: 'Farmatsevtika va fitoterapiya sirlari.', duration: '2 yil', features: "Botanika, Dori tayyorlash, Fitoterapiya", imgUrl: '/assets/famali-photo/DSC00980.jpg', iconName: 'Sprout' },
    ],
  },

  // ── Qo'shimcha imkoniyatlar ─────────────────────────────
  extras: {
    type: mongoose.Schema.Types.Mixed,
    default: ["IT va Robototexnika", "Ingliz tili (IELTS tayyorlov)", "Matematika olimpiadasi", "Shaxmat", "Stol tennisi", "Ijodiy to'garaklar"],
  },

  // ── Afzalliklar ─────────────────────────────────────────
  features: {
    type: mongoose.Schema.Types.Mixed,
    default: [
      { title: "Tajribali o'qituvchilar", desc: "Har bir fandan yuqori malakali va tajribali pedagoglar jamoasi" },
      { title: "Zamonaviy sinf xonalar",  desc: "Eng zamonaviy jihozlar, laboratoriya va multimedia vositalari" },
      { title: "Individual yondashuv",    desc: "Har bir o'quvchiga alohida e'tibor va o'quv rejasi" },
      { title: "Olimpiada natijalari",    desc: "Respublika va xalqaro olimpiadalarda yuksak yutuqlar" },
    ],
  },

  // ── Grant kartalari ─────────────────────────────────────
  scholarshipCards: {
    type: mongoose.Schema.Types.Mixed,
    default: [
      { title: 'SAT 1200+',       subtitle: '',            amount: '2 MLN',   amountUnit: 'so\'m', badge: "Deyarli bepul o'qish", colorType: 'blue' },
      { title: 'Chet tili C1',    subtitle: 'IELTS 7.0+',  amount: '1 MLN',   amountUnit: 'so\'m', badge: 'Katta chegirma',        colorType: 'teal' },
      { title: 'Chet tili B2',    subtitle: 'IELTS 5.5-6.5', amount: '500 MING', amountUnit: 'so\'m', badge: 'Stipendiya',         colorType: 'blue2' },
      { title: 'Fan sertifikati', subtitle: 'B+ darajasi', amount: '500 MING', amountUnit: 'so\'m', badge: 'Stipendiya',           colorType: 'coral' },
    ],
  },

  // ── Kurslar sahifasi ────────────────────────────────────
  coursesHeroTitle:    { type: String, default: "Barcha kurslar va yo'nalishlar" },
  coursesHeroSubtitle: { type: String, default: "10-sinfdan 11-sinfgacha bo'lgan barcha fanlar bo'yicha chuqurlashtirilgan ta'lim dasturlari." },
  coursesHeroImage:    { type: String, default: '/assets/images/DSC01036.jpg' },
  coursesHighlights: {
    type: mongoose.Schema.Types.Mixed,
    default: [
      { img: '/assets/icons/icon-02.jpg', title: 'Kimyo',       students: '120+' },
      { img: '/assets/icons/icon-04.jpg', title: 'Adabiyot',    students: '85+' },
      { img: '/assets/icons/icon-06.jpg', title: 'Olimpiadalar', students: '200+' },
      { img: '/assets/icons/icon-08.jpg', title: 'Tadqiqot',    students: '60+' },
    ],
  },
  coursesCtaTitle:    { type: String, default: "Farzandingizni Topexga yozing!" },
  coursesCtaSubtitle: { type: String, default: "Ariza qoldiring — biz siz bilan bog'lanamiz" },
  coursesCtaPhone:    { type: String, default: '+998909898447' },

  // ── Galereya sahifasi ───────────────────────────────────
  galleryHeroTitle:    { type: String, default: "Topex hayoti kadrlarda" },
  galleryHeroSubtitle: { type: String, default: "Ta'lim jarayoni, tadbirlar va talabalarimizning muvaffaqiyatlaridan eng yorqin lavhalar." },
  galleryHeroImage:    { type: String, default: '/assets/images/DSC01036.jpg' },

  // ── Blog sahifasi ───────────────────────────────────────
  blogHeroTitle:    { type: String, default: 'Bizning Videolar' },
  blogHeroSubtitle: { type: String, default: "Topex Texnikumidagi amaliy darslar, tadbirlar va hayot lavhalaridan eng sara videolar." },
  blogHeroImage:    { type: String, default: '/assets/images/DSC01036.jpg' },

}, { timestamps: true });

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
