import {Router} from 'express';
import pool from '../db.js';
const router = Router();
router.get('/', async (req, res) => {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const {rows} = await pool.query(`
        select j.id, j.name, j.year_of_birth, j.biography, (select count(*):: int from rides_of_jockeys r where r.jockey_id = j.id) as horse_count from jockeys j
        where ($1::text is null or j.name ilike $1) order by j.name`, [search ? `%${search}%` : null]);
    res.json(rows);
});
router.get('/:id', async (req, res) => {
    const id  = Number(req.params.id);
    if(!Number.isInteger(id) || id < 0 || id > 51){
        return res.status(400).json({error: 'Invalid Id.'});
    }
    const {rows} = await pool.query(`
        select j.*, (select coalesce(json_agg(json_build_object('id', h.id, 'horse_name', h.horse_name,'rank',h.rank) order by h.rank), '[]') from rides_of_jockeys r join horses h on h.id = r.horse_id 
        where r.jockey_id = j.id) as horses from jockeys j where j.id = $1`, [id]);
    if(rows.length === 0){
        return res.status(404).json({error: 'Jockey not found.'});
    }
    res.json(rows[0]);
});
export default router;