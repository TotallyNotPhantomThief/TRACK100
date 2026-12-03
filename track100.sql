create table horses(
id serial PRIMARY key,
horse_name varchar(100) not null,
year_of_birth int,
name_of_owner varchar(100),
earnings bigint not null
);


create table track_surfaces(
id serial PRIMARY key,
surface varchar(20)
);


create table jockeys(
id serial PRIMARY key,
name varchar(100),
year_of_birth int
);

create table rides_of_jockeys(
horse_id int REFERENCES horses(id),
jockey_id int references jockeys(id),
primary key (horse_id,jockey_id)
);

create table horse_track_surfaces(
    horse_id int not null references horses(id) on delete cascade,
    surface_id int not null references track_surfaces(id) ON delete cascade,
    primary key (horse_id, surface_id)
);


insert into track_surfaces(surface) values ('Turf'), ('Dirt'), ('Synthetic');

insert into horses(horse_name, year_of_birth,name_of_owner,earnings) values
('Secretariat',1970,'Penny Chenery',10225455),
('Native Dancer',1950,'Alfred G. Vanderbilt',9892199),
('Dr.Fager',1964,'Tartan Stable',10007753),
('Kingston',1884,'Phil Dwyer - Michael Dwyer -',5292153),
('Man o War',1917,'Samuel D. Riddle',4429316),
('Count Fleet',1940,'Mrs. John D. Hertz',4969676),
('Boston',1833,'Nathaniel Rives',2002142),
('Kelso',1957,'Allaire du Pont',20603754),
('Hindoo',1878,'Dwyer Brothers Stable',2378294),
('Citation',1945,'Calumet Farm', 15042594),
('Colin',1905,'James R. Keene',6433288),
('Tom Fool',1949,'Greentree Stable',7266892),
('Damascus',1964,'Edith W. Bancroft',11610306),
('Eclipse',1764,'Dennis O kelly',700254),
('Spectacular Bid',1976,'Hawksworth Farm',11393486),
('Bold Ruler',1954,'Wheatley Stable',9170791),
('Luke Blackburn',1877,'Captain Jim Williams',1636597),
('Round Table',1954,'Travis M. Kerr', 20639528),
('Whirlaway', 1938,'Ben A. Jones',12473859),
('Hanover',1884,'Phil Dwyer',4223775),
('Sysonby', 1902,'James R. Keene',7073847),
('Kentucky ',1861,'John Hunter',715353),
('Buckpasser',1963,'Ogden Phipps',15317626),
('Affirmed',1975,'Harbor View Farm',11128648),
('Cigar',1990,'Allen E. Paulson',21577090),
('Salvator',1886,'James Ben Ali Haggin',4144101),
('Exterminator',1915,'Willis Sharpe Kilmer',4993504),
('Henry Of Navarre',1891,'Byron Mcclelland',2771809),
('Seattle Slew',1974,'Mickey and Karen L. Taylor',6580292),
('Equipoise', 1928,'Cornelius Vanderbilt Whitney, Harry Payne Whitney',7743075),
('Swaps',1952,'Rex C. Ellsworth',10613984),
('Nashua',1952,'Belair Stud',16155212),
('Duke Of Magenta', 1875,'George L. Lorillard',1533529),
(' Phar Lap ', 1926,'Harry R. Telford',7425291),
('Gallant Fox ', 1927,'Belair Stud', 6622877),
(' War Admiral ', 1934,'Glen Riddle Farm',6372192),
(' Wise Dan ', 2007,'Morton Fink',11025675),
('Longfellow',1867,'Nantura Stud',303954),
(' John Henry ',1975,'Dotsam Stable',23799985),
('Assault',1943,'King Ranch',11156895),
('Nearco',1935,'Federico Tesio',9089530),
('Challedon',1936,'Branncastle Farm',7931429),
('Roseben',1901,'Davy C. Johnson',2897422),
(' Riva Ridge ',1969,'Penny Chenery',8878124),
('Domino', 1891,'Foxhall P. Keene',7301395 ),
('Point Given', 1998,'Thoroughbred Corporation',7499539),
('Discovery',1931,'Alfred G. Vanderbilt',4768612),
('Sunday Silence',1986,'Charles Whittingham',13475166),
('Armed', 1941,'Calumet',13294596),
('Commando',1898,'James R. Keene',2330219),
(' Ben Brush ',1893,'Michael F. Dwyer',2688116),
('Grey Lag',1918,'Rancocas Stable',2603078),
('Hamburg',1895,'John E. Madden',2455291),
('Planet',1855,'A. J. Alexander',2465928),
('Ack Ack',1966,'E. E. Fogelson',5490252),
(' Twenty Grand ',1928,'Greentree Stable',5812961),
('Lexington',1850,'Richard Ten Broeck',1195760),
('Zev',1920,'Rancocas Stable',6199138),
(' Sword Dancer ',1956,'Brookmeade Stable',9439077),
(' Gallant Man ',1954,'Ralph Lowe',6064561),
(' Seabiscuit ',1933,'Charles S. Howard',10429279),
(' Slew o Gold ',1980,'Equusequity Stable',11607827),
('Alsab',1939,'Albert Sabath',7490871),
('Hill Prince',1947,'Christopher T. Chenery',5859153),
('Coaltown',1945,'Calumet',5842462),
(' Northern Dancer ',1961,'E. P. Taylor',6334665),
('Johnstown',1936,'Belair Stud',4100378),
('Fashion',1837,'William Gibbons',1746837),
('Sham',1970,'Sigmund Sommer',1531818),
('Asteroid',1861,'R. A. Alexander',205903),
(' Twilight Tear ',1941,'Calumet',3888379),
(' Risen Star ',1985,'Louie J. Roussel III',5799604),
(' Miss Woodford ',1880,'Phil Dwyer',4194880),
('Ghostzapper',2000,'Stronach Stables',6151993),
('Sarazen',1921,'Fair Stable',4387642),
(' Emperor Of Norfolk ',1885,'Lucky Baildwin',2816973),
('Silver Charm',1994,'Beverly J. Lewis',14427009),
('Cicada',1959,'Christopher T. Chenery',8786586),
(' American Pharoah ',2012,'Ahmed Zayat',12317983),
('Busher',1942,'Louis B. Mayer',6289057),
(' California Chrome ',2011,'California Chrome LLC',20862640),
('Parole',1873,'Pierre Lorillard',2813859),
(' Ten Broeck ',1872,'F. B. Harper',892954),
(' Top Flight ',1929,'Cornelius Vanderbilt Whitney',6264602),
(' Majestic Prince ',1966,'Frank McMahon',3811946),
(' Arts and Letters ',1966,'Paul Mellon ',5799194),
('Bimelech',1937,'Col. E. R. Bradley',6015966),
(' A.P. Indy ',1989,'Tomonori Tsurumaki',7194126),
(' Cougar II ',1966,'Mary F. Jones',9435152),
(' Reigh Count ',1925,'Fannie Hertz',3549372),
(' Harry Bassett ',1868,'Col. David McDaniel',1547018),
(' Tim Tam ',1955,'Calumet',5459536),
('Lure',1989,'Claiborne Farm',5897132),
('Exceller',1973,'Nelson Bunker Hunt',8906059),
(' Lady s Secret ',1982,'Eugene V. Klein',9304110),
(' Blue Larkspur ',1926,'Col. E. R. Bradley',5394395),
('Regret',1912,'Harry Payne Whitneyv',1180601),
(' Native Diver ',1959,'Louis K. Shapiro',10877528),
(' Zenyatta ',2004,'Ann Moss',11436398),
(' Gallant Bloom ',1966,'King Ranch',5003039);






