const { body, param, validationResult } = require('express-validator');

// Validation rules for creating/updating notes
const noteValidationRules = () => {
  return [
    body('title')
      .trim()
      .notEmpty().withMessage('Title is required')
      .isLength({ min: 1, max: 100 }).withMessage('Title must be between 1 and 100 characters')
      .escape(),
    body('content')
      .trim()
      .notEmpty().withMessage('Content is required')
      .isLength({ min: 1, max: 5000 }).withMessage('Content must be between 1 and 5000 characters')
      .escape()
  ];
};

// Validation rule for MongoDB ObjectId
const idValidationRule = () => {
  return [
    param('id')
      .isMongoId().withMessage('Invalid note ID format')
  ];
};

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

module.exports = {
  noteValidationRules,
  idValidationRule,
  validate
};