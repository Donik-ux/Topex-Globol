const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema({
  phone: { type: String, default: '+998 71 123 45 67' },
  phone2: { type: String, default: '' },
  email: { type: String, default: 'info@topex.uz' },
  address: { type: String, default: 'Toshkent shahri' },
  workingHours: { type: String, default: 'Du-Sha: 8:00 - 18:00' },
  mapLink: { type: String, default: '' },
  telegram: { type: String, default: '' },
  instagram: { type: String, default: '' },
  facebook: { type: String, default: '' },
  youtube: { type: String, default: '' },
  heroTitle: { type: String, default: "Kelajakni bugun shakllantir" },
  heroSubtitle: { type: String, default: "Topex texnikumida sifatli ta'lim oling" },
  heroBtn: { type: String, default: "Hozir ariza topshiring" },
  aboutTitle: { type: String, default: "Topex texnikumi haqida" },
  aboutText: { type: String, default: "Biz 2010-yildan beri yoshlarni kasbiy ta'lim berib kelmoqdamiz." },
  statsStudents: { type: String, default: '600+' },
  statsBranches: { type: String, default: '3+' },
  statsTeachers: { type: String, default: '50+' },
  statsGrades: { type: String, default: '10–11' },
}, { timestamps: true });

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
