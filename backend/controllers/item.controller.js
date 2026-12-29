const mongoose = require('mongoose');
const {
  Item,
  REPORT_TYPES,
  ITEM_CATEGORIES,
  ITEM_STATUSES,
} = require('../models/Item');

const formatValidationError = (error) => {
  const details = Object.values(error.errors).map((err) => err.message);
  return {
    message: 'Validation failed',
    errors: details,
  };
};

// POST /api/items - Create a lost/found item report
const createItem = async (req, res, next) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    // Initial status for every new report must be Open
    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open',
    });

    return res.status(201).json({
      message: 'Item report created successfully',
      data: newItem,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json(formatValidationError(error));
    }
    return next(error);
  }
};

// GET /api/items - Get all item reports with optional search and filters
const getItems = async (req, res, next) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.itemName = { $regex: escaped, $options: 'i' };
    }

    if (reportType && reportType !== 'All') {
      if (!REPORT_TYPES.includes(reportType)) {
        return res.status(400).json({
          message: `Invalid reportType. Allowed values: ${REPORT_TYPES.join(', ')}`,
        });
      }
      filter.reportType = reportType;
    }

    if (category && category !== 'All') {
      if (!ITEM_CATEGORIES.includes(category)) {
        return res.status(400).json({
          message: `Invalid category. Allowed values: ${ITEM_CATEGORIES.join(', ')}`,
        });
      }
      filter.category = category;
    }

    if (status && status !== 'All') {
      if (!ITEM_STATUSES.includes(status)) {
        return res.status(400).json({
          message: `Invalid status. Allowed values: ${ITEM_STATUSES.join(', ')}`,
        });
      }
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      count: items.length,
      data: items,
    });
  } catch (error) {
    return next(error);
  }
};

// GET /api/items/:id - Get item report details
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({ data: item });
  } catch (error) {
    return next(error);
  }
};

// PUT /api/items/:id - Update item details or status
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'No valid fields provided for update',
      });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({
      message: 'Item report updated successfully',
      data: updatedItem,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json(formatValidationError(error));
    }
    return next(error);
  }
};

// DELETE /api/items/:id - Delete an item report
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const deletedItem = await Item.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({
      message: 'Item report deleted successfully',
      data: { id: deletedItem._id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
};
