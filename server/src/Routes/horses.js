import {Router} from "express";
import pool from "../db.js";
const router = Router();
router.get('/', async (req, res) => {
    const {rows} = await pool.query(
        'SELECT id, horse_name, year_of_birth, name_of_owner, earnings, rank, sire FROM horses ORDER BY rank'
    );
    res.json(rows);
});


export default router;