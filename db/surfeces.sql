update horses set horse_name = trim(horse_name);

insert into horse_track_surfaces(horse_id, surface_id)
select h.id, s.id
from horses h
join track_surfaces s on s.surface = 'Dirt'
on conflict do nothing;

insert into horse_track_surfaces(horse_id, surface_id)
select h.id, s.id
from horses h
join track_surfaces s on s.surface = 'Turf'
where h.horse_name in (
  'Secretariat', 'Kelso', 'Eclipse', 'Nearco', 'Exceller',
  'John Henry', 'Cougar II', 'Lure', 'Wise Dan'
)
on conflict do nothing;

insert into horse_track_surfaces(horse_id, surface_id)
select h.id, s.id
from horses h
join track_surfaces s on s.surface = 'Synthetic'
where h.horse_name in ('Zenyatta', 'California Chrome', 'Wise Dan')
on conflict do nothing;

delete from horse_track_surfaces
where surface_id = (select id from track_surfaces where surface = 'Dirt')
  and horse_id in (select id from horses where horse_name in ('Eclipse', 'Nearco'));

select h.horse_name, string_agg(s.surface, ', ' order by s.surface) as surfaces
from horses h
join horse_track_surfaces hs on hs.horse_id = h.id
join track_surfaces s on s.id = hs.surface_id
group by h.horse_name
order by h.horse_name;