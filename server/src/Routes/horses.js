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

router.get('/compare', async (req, res) => {
    const raw = typeof req.query.ids === 'string' ? req.query.ids.trim() : '';
    const ids = [...new Set(raw.split(',').map(Number))];
    if(ids.length < 2 || ids.length > 5 || ids.some((id)=> !Number.isInteger(id)|| id< 1 || id > 100)
    ){
return res.status(400).json({error: 'Invalid Ids.'});
}
const {rows} = await pool.query(`select h.id, h.horse_name, h.year_of_birth, h.name_of_owner, h.earnings,
            h.rank, h.sire, h.dam, h.image_url,
            (select coalesce(array_agg(s.surface order by s.surface), '{}')
             from horse_track_surfaces hs
             join track_surfaces s on s.id = hs.surface_id
             where hs.horse_id = h.id) as surfaces,
            (select coalesce(json_agg(json_build_object('id', j.id, 'name', j.name) order by j.name), '[]')
             from rides_of_jockeys r join jockeys j on j.id = r.jockey_id
             where r.horse_id = h.id) as jockeys
             from horses h
            where h.id = any($1::int[])
             order by h.rank`, [ids]);
if(rows.length !== ids.length){
    return res.status(404).json({error: 'One or more horses not found.'});
}
res.json(rows);
});



router.get('/:id', async (req, res) => {
    const id  = Number(req.params.id);
    if(!Number.isInteger(id) || id < 0 || id > 100){
        return res.status(400).json({error: 'Invalid Id.'});
    }
    const {rows} = await pool.query(`
        select h.*,
        (select coalesce(array_agg(s.surface order by s.surface), '{}')
        from horse_track_surfaces hs join track_surfaces s on s.id = hs.surface_id where hs.horse_id = h.id) as surfaces,
        (select coalesce(json_agg(json_build_object('id', j.id, 'name', j.name) order by j.name), '[]')
        from rides_of_jockeys r join jockeys j on j.id = r.jockey_id where r.horse_id = h.id) as jockeys
        from horses h where h.id = $1
    `, [id]);
 if( rows.length === 0){
    return res.status(404).json({error: 'Horse not found.'});
 }
 res.json(rows[0]);
 });

export default router;    