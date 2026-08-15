const express = require('express');
const pool = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();
router.use(authenticateToken);

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM doctors ORDER BY full_name');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch doctors' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM doctors WHERE id = $1', [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ error: 'Doctor not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch doctor' });
  }
});

router.post('/', requireRole('admin'), async (req, res) => {
  try {
    const { full_name, specialty, phone, email } = req.body;
    if (!full_name) return res.status(400).json({ error: 'full_name is required' });

    const result = await pool.query(
      `INSERT INTO doctors (full_name, specialty, phone, email) VALUES ($1,$2,$3,$4) RETURNING *`,
      [full_name, specialty, phone, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Email already exists' });
    console.error(err);
    res.status(500).json({ error: 'Failed to create doctor' });
  }
});

router.put('/:id', requireRole('admin'), async (req, res) => {
  try {
    const { full_name, specialty, phone, email } = req.body;
    const result = await pool.query(
      `UPDATE doctors SET full_name=$1, specialty=$2, phone=$3, email=$4 WHERE id=$5 RETURNING *`,
      [full_name, specialty, phone, email, req.params.id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Doctor not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update doctor' });
  }
});

router.delete('/:id', requireRole('admin'), async (req, res) => {
  try {
    await pool.query('DELETE FROM doctors WHERE id = $1', [req.params.id]);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete doctor' });
  }
});

module.exports = router;