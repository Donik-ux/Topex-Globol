const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const { uploadGallery, uploadTestimonial, handleMulterError } = require('../middleware/upload');

const {
  getDashboardStats, getUsers, getUserById, updateUser, deleteUser, toggleUserBlock,
  getApplications, updateApplicationStatus, deleteApplication,
  getAdminCourses, getAdminArticles,
} = require('../controllers/adminController');

const { getAdminGallery, createGalleryItem, updateGalleryItem, deleteGalleryItem } = require('../controllers/galleryController');
const { getAdminTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } = require('../controllers/testimonialController');
const { getAdminFaqs, createFaq, updateFaq, deleteFaq } = require('../controllers/faqController');
const { getAdminScholarships, createScholarship, updateScholarship, deleteScholarship } = require('../controllers/scholarshipController');
const { getSettings, updateSettings } = require('../controllers/settingsController');

const adminOnly = [protect, restrictTo('ADMIN', 'SUPER_ADMIN')];

// Dashboard
router.get('/stats', ...adminOnly, getDashboardStats);

// Foydalanuvchilar
router.get('/users', ...adminOnly, getUsers);
router.get('/users/:id', ...adminOnly, getUserById);
router.put('/users/:id', ...adminOnly, updateUser);
router.delete('/users/:id', ...adminOnly, deleteUser);
router.patch('/users/:id/toggle-block', ...adminOnly, toggleUserBlock);

// Arizalar
router.get('/applications', ...adminOnly, getApplications);
router.put('/applications/:id', ...adminOnly, updateApplicationStatus);
router.delete('/applications/:id', ...adminOnly, deleteApplication);

// Kurslar (admin ko'rinishi)
router.get('/courses', ...adminOnly, getAdminCourses);

// Maqolalar (admin ko'rinishi)
router.get('/articles', ...adminOnly, getAdminArticles);

// Galereya
router.get('/gallery', ...adminOnly, getAdminGallery);
router.post('/gallery', ...adminOnly, uploadGallery.single('image'), handleMulterError, createGalleryItem);
router.put('/gallery/:id', ...adminOnly, uploadGallery.single('image'), handleMulterError, updateGalleryItem);
router.delete('/gallery/:id', ...adminOnly, deleteGalleryItem);

// Sharhlar (Testimonials)
router.get('/testimonials', ...adminOnly, getAdminTestimonials);
router.post('/testimonials', ...adminOnly, uploadTestimonial.single('avatar'), handleMulterError, createTestimonial);
router.put('/testimonials/:id', ...adminOnly, uploadTestimonial.single('avatar'), handleMulterError, updateTestimonial);
router.delete('/testimonials/:id', ...adminOnly, deleteTestimonial);

// FAQ
router.get('/faq', ...adminOnly, getAdminFaqs);
router.post('/faq', ...adminOnly, createFaq);
router.put('/faq/:id', ...adminOnly, updateFaq);
router.delete('/faq/:id', ...adminOnly, deleteFaq);

// Grantlar
router.get('/scholarships', ...adminOnly, getAdminScholarships);
router.post('/scholarships', ...adminOnly, createScholarship);
router.put('/scholarships/:id', ...adminOnly, updateScholarship);
router.delete('/scholarships/:id', ...adminOnly, deleteScholarship);

// Sayt sozlamalari
router.get('/settings', ...adminOnly, getSettings);
router.put('/settings', ...adminOnly, updateSettings);

module.exports = router;
