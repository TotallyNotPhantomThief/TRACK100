import {Router} from 'express';
import pool from '../db.js';
const router = Router();
router.get('/', async (req, res) => {
    const {rows} = await pool.query(`
        select s.id, s.surface, s.description, (select count(*)::int from horse_track_surfaces hs where hs.surface_id = s.id) as horse_count from track_surfaces s order by s.id`);
    res.json(rows);
});
router.get('/:id', async (req, res) => {
    const id  = Number(req.params.id);
    if(!Number.isInteger(id) || id < 0 || id > 4){
        return res.status(400).json({error: 'Invalid Id.'});
    }
    const {rows} = await pool.query(`select s.*, (select coalesce(json_agg(json_build_object('id',h.id,'horse_name',h.horse_name,'rank',h.rank)
        order by h.rank), '[]') from horse_track_surfaces hs join horses h on h.id = hs.horse_id where hs.surface_id = s.id) as horses from track_surfaces s where s.id = $1`, [id]);
    if(rows.length === 0){
        return res.status(404).json({error: 'Surface not found.'});
    }
    res.json(rows[0]);
});
export default router;
