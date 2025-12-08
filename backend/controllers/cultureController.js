import Culture from '../models/Culture.js';

export const getAllCulture = async (req, res) => {
  try {
    const culture = await Culture.find();
    res.json({ success: true, data: culture });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCultureById = async (req, res) => {
  try {
    const culture = await Culture.findById(req.params.id);
    if (!culture) {
      return res.status(404).json({ success: false, message: 'Culture not found' });
    }
    res.json({ success: true, data: culture });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCulture = async (req, res) => {
  try {
    const culture = await Culture.create(req.body);
    res.status(201).json({ success: true, data: culture });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateCulture = async (req, res) => {
  try {
    const culture = await Culture.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!culture) {
      return res.status(404).json({ success: false, message: 'Culture not found' });
    }
    res.json({ success: true, data: culture });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteCulture = async (req, res) => {
  try {
    const culture = await Culture.findByIdAndDelete(req.params.id);
    if (!culture) {
      return res.status(404).json({ success: false, message: 'Culture not found' });
    }
    res.json({ success: true, message: 'Culture deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
