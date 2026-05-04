const SiteSettings = require('../models/SiteSettings');
const { sendSuccess, sendError } = require('../utils/response');

const getSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) settings = await SiteSettings.create({});
    return sendSuccess(res, { data: settings });
  } catch (e) {
    return sendError(res, e.message);
  }
};

const updateSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) settings = new SiteSettings();
    Object.assign(settings, req.body);
    await settings.save();
    return sendSuccess(res, { data: settings }, 'Sayt sozlamalari saqlandi');
  } catch (e) {
    return sendError(res, e.message);
  }
};

module.exports = { getSettings, updateSettings };
