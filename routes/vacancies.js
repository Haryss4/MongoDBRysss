const express = require('express');
const router = express.Router();
const Vacancy = require('../models/Vacancy');
const auth = require('../middleware/auth');

// Public: List vacancies
router.get('/', async (req, res) => {
  const vacancies = await Vacancy.find();
  res.json(vacancies);
});

// Auth: Detail vacancy
router.get('/:id', auth, async (req, res) => {
  const vacancy = await Vacancy.findById(req.params.id);
  if (!vacancy) return res.status(404).json({ msg: 'Vacancy not found' });
  res.json(vacancy);
});

// Auth: Apply job (member only)
router.post('/:id/apply', auth, async (req, res) => {
  if (req.user.role !== 'member') return res.status(403).json({ msg: 'Only members can apply' });
  res.json({ msg: `User ${req.user.id} applied to job ${req.params.id}` });
});

module.exports = router;
