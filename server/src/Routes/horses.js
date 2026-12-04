import {Router} from 'express';
import pool from '../db.js';
const router = Router();
const SORTS = {
    rank : 'h.rank asc',
    name : 'h.horse_name asc',
    earnings: 'h.earnings desc'
};
router.get('/', async (req, res) => {
    const sort = req.query.sort || 'rank';
    if (!SORTS[sort]) {
        return res.status(400).json({error: 'Invalid sorting.'});
    }    
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const surface = typeof req.query.surface === 'string' ? req.query.surface.trim() : '';
    const params= [];
    const where = [];
    if (search){
        params.push(`%${search}%`);
        const p = `$${params.length}`;
        where.push(`(h.horse_name ilike ${p} or exists (
            select 1 from rides_of_jockeys r
            join jockeys j on j.id = r.jockey_id
            where r.horse_id = h.id and j.name ilike ${p})
            or exists (
            select 1 from horse_track_surfaces hs
            join track_surfaces s on s.id = hs.surface_id
            where hs.horse_id = h.id and s.surface ilike ${p})
            )`);

    }
    if (surface){
        params.push(surface);
        where.push(`exists (
            select 1 from horse_track_surfaces hs
            join track_surfaces s on s.id = hs.surface_id
            where hs.horse_id = h.id and lower(s.surface) = lower ($${params.length}))`);
        }
        const sql = `
        select h.id, h.horse_name, h.year_of_birth, h.name_of_owner, h.earnings,
        h.rank, h.sire,(select coalesce(array_agg(s.surface order by s.surface), '{}')
        from horse_track_surfaces hs
        join track_surfaces s on s.id = hs.surface_id
        where hs.horse_id = h.id) as surfaces
        from horses h ${where.length ? 'where ' + where.join(' and ') : ''}
        order by ${SORTS[sort]}
        `;
    const {rows} = await pool.query(sql, params);
    res.json(rows);
});
export default router;    