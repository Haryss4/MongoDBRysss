const express = require('express');
const router = express.Router();
const Vacancy = require('../models/Vacancy');
const auth = require('../middleware/auth');

// Admin: Create vacancy
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });

  const { title, description, company } = req.body;
  const vacancy = new Vacancy({ title, description, company });
  await vacancy.save();
  res.json(vacancy);
});

// Admin: Delete vacancy
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });

  await Vacancy.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Vacancy deleted' });
});

// Admin: Edit vacancy
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });

  const { title, description, company } = req.body;
  const vacancy = await Vacancy.findByIdAndUpdate(
    req.params.id,
    { title, description, company },
    { new: true }
  );
  res.json(vacancy);
});

module.exports = router;
