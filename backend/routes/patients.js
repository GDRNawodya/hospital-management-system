const express = require('express');
const pool = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
router.use(authenticateToken);

router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM patients ORDER BY created_at DESC');
  res.json(result.rows);
});

router.get('/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM patients WHERE id = $1', [req.params.id]);
  if (!result.rows[0]) return res.status(404).json({ error: 'Patient not found' });
  res.json(result.rows[0]);
});

router.post('/', async (req, res) => {
  const { full_name, nic, dob, gender, phone, address } = req.body;
  const result = await pool.query(
    `INSERT INTO patients (full_name, nic, dob, gender, phone, address)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [full_name, nic, dob, gender, phone, address]
  );
  res.status(201).json(result.rows[0]);
});

router.put('/:id', async (req, res) => {
  const { full_name, nic, dob, gender, phone, address } = req.body;
  const result = await pool.query(
    `UPDATE patients SET full_name=$1, nic=$2, dob=$3, gender=$4, phone=$5, address=$6
     WHERE id=$7 RETURNING *`,
    [full_name, nic, dob, gender, phone, address, req.params.id]
  );
  if (!result.rows[0]) return res.status(404).json({ error: 'Patient not found' });
  res.json(result.rows[0]);
});

router.delete('/:id', async (req, res) => {
  await pool.query('DELETE FROM patients WHERE id = $1', [req.params.id]);
  res.status(204).send();
});

module.exports = router;