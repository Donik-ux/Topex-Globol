const multer = require('multer');
const path = require('path');
const { sendError } = require('../utils/response');

const storage = (folder) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, `../uploads/${folder}`));
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const name = `${folder}-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      cb(null, name);
    },
  });

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp/;
  const extname = allowed.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowed.test(file.mimetype);
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Faqat rasm fayllari qabul qilinadi (jpeg, jpg, png, gif, webp)'));
  }
};

const createUpload = (folder) =>
  multer({
    storage: storage(folder),
    limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 },
    fileFilter,
  });

const uploadImage = createUpload('images');
const uploadAvatar = createUpload('avatars');
const uploadPost = createUpload('posts');
const uploadGallery = createUpload('gallery');
const uploadTestimonial = createUpload('testimonials');

const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return sendError(res, 'Fayl hajmi juda katta (max 25MB)', 400);
    }
    return sendError(res, err.message, 400);
  }
  if (err) return sendError(res, err.message, 400);
  next();
};

module.exports = { uploadImage, uploadAvatar, uploadPost, uploadGallery, uploadTestimonial, handleMulterError };
