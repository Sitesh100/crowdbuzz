const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const { noteValidationRules, idValidationRule, validate } = require('../middleware/validator');

// Create note
router.post('/', noteValidationRules(), validate, noteController.createNote);

// Get all notes
router.get('/', noteController.getAllNotes);

// Update note
router.put('/:id', idValidationRule(), noteValidationRules(), validate, noteController.updateNote);

// Delete note
router.delete('/:id', idValidationRule(), validate, noteController.deleteNote);

module.exports = router;