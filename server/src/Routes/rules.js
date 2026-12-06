import { Router } from 'express';
import pool from '../db.js';

const router = Router();
router.get('/', async (req, res) => {
  const { rows } = await pool.query(
    'select id, title, content, source_url from rules order by id'
  );
  res.json(rows);
});

export default router;