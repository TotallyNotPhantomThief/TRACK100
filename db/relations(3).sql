BEGIN;

INSERT INTO horse_track_surfaces (horse_id, surface_id)
SELECT h.id, s.id
FROM horses h
JOIN track_surfaces s ON s.surface = 'Dirt'
ON CONFLICT DO NOTHING;

INSERT INTO horse_track_surfaces (horse_id, surface_id)
SELECT h.id, s.id
FROM horses h
JOIN track_surfaces s ON s.surface = 'Turf'
WHERE h.horse_name IN (
  'Secretariat', 'Kelso', 'Eclipse', 'Nearco', 'Exceller',
  'John Henry', 'Cougar II', 'Lure', 'Wise Dan'
)
ON CONFLICT DO NOTHING;

INSERT INTO horse_track_surfaces (horse_id, surface_id)
SELECT h.id, s.id
FROM horses h
JOIN track_surfaces s ON s.surface = 'Synthetic'
WHERE h.horse_name IN ('Zenyatta', 'California Chrome', 'Wise Dan')
ON CONFLICT DO NOTHING;

DELETE FROM horse_track_surfaces
WHERE surface_id = (SELECT id FROM track_surfaces WHERE surface = 'Dirt')
  AND horse_id IN (SELECT id FROM horses WHERE horse_name IN ('Eclipse', 'Nearco'));

INSERT INTO rides_of_jockeys (horse_id, jockey_id)
SELECT h.id, j.id
FROM (
  VALUES
    ('Secretariat', 'Eddie Maple'),
    ('Native Dancer', 'Eric Guerin'),
    ('Dr.Fager', 'Braulio Baeza'),
    ('Man o War', 'Clarence Kummer'),
    ('Count Fleet', 'John Longden'),
    ('Kelso', 'Ismael Valenzuela'),
    ('Citation', 'Steve Brooks'),
    ('Colin', 'J. Notter'),
    ('Tom Fool', 'Ted Atkinson'),
    ('Damascus', 'Larry Adams'),
    ('Spectacular Bid', 'Bill Shoemaker'),
    ('Bold Ruler', 'Eddie Arcaro'),
    ('Round Table', 'Bill Shoemaker'),
    ('Whirlaway', 'George Woolf'),
    ('Sysonby', 'Willie Shaw'),
    ('Buckpasser', 'Braulio Baeza'),
    ('Affirmed', 'Laffit Pincay Jr.'),
    ('Cigar', 'Jerry Bailey'),
    ('Exterminator', 'James Wallace'),
    ('Seattle Slew', 'Angel Cordero Jr.'),
    ('Equipoise', 'Raymond Workman'),
    ('Swaps', 'Bill Shoemaker'),
    ('Nashua', 'Eddie Arcaro'),
    ('Phar Lap', 'James Pike'),
    ('Gallant Fox', 'Earl Sande'),
    ('War Admiral', 'Charles Kurtsinger'),
    ('Wise Dan', 'John Velazquez'),
    ('John Henry', 'Chris McCarron'),
    ('Challedon', 'George Seabo'),
    ('Roseben', 'R. Shaw'),
    ('Riva Ridge', 'Eddie Maple'),
    ('Point Given', 'Gary Stevens'),
    ('Sunday Silence', 'Patrick Valenzuela'),
    ('Commando', 'Henry Spencer'),
    ('Ben Brush', 'Willie Simms'),
    ('Ack Ack', 'Bill Shoemaker'),
    ('Twenty Grand', 'Silvio Coucci'),
    ('Zev', 'Earl Sande'),
    ('Sword Dancer', 'Bill Boland'),
    ('Seabiscuit', 'John Pollard'),
    ('Slew o Gold', 'Angel Cordero Jr.'),
    ('Alsab', 'Carroll Bierman'),
    ('Hill Prince', 'Eddie Arcaro'),
    ('Northern Dancer', 'Bill Hartack'),
    ('Sham', 'Laffit Pincay Jr.'),
    ('Johnstown', 'James Stout'),
    ('Twilight Tear', 'Douglas Dodson'),
    ('Risen Star', 'Eddie Delahoussaye'),
    ('Miss Woodford', 'Jimmy McLaughlin'),
    ('Ghostzapper', 'Javier Castellano'),
    ('Silver Charm', 'Chris Antley'),
    ('Cicada', 'Robert Ussery'),
    ('American Pharoah', 'Victor Espinoza'),
    ('Busher', 'John Longden'),
    ('California Chrome', 'Victor Espinoza'),
    ('Ten Broeck', 'M. Kelso'),
    ('Top Flight', 'Raymond Workman'),
    ('Majestic Prince', 'Bill Hartack'),
    ('Arts and Letters', 'Braulio Baeza'),
    ('Bimelech', 'Fred Smith'),
    ('A.P. Indy', 'Eddie Delahoussaye'),
    ('Cougar II', 'Bill Shoemaker'),
    ('Reigh Count', 'Charles Lang'),
    ('Tim Tam', 'Ismael Valenzuela'),
    ('Lure', 'Mike Smith'),
    ('Lady s Secret', 'Chris McCarron'),
    ('Blue Larkspur', 'Mack Garner'),
    ('Regret', 'Frank Robinson'),
    ('Native Diver', 'Bill Shoemaker'),
    ('Zenyatta', 'Mike Smith'),
    ('Gallant Bloom', 'John Rotz')
) AS v(horse, jockey)
JOIN horses h ON h.horse_name = v.horse
JOIN jockeys j ON j.name = v.jockey
ON CONFLICT DO NOTHING;

COMMIT;