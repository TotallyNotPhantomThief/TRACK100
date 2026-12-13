CREATE TABLE horses (
  id SERIAL PRIMARY KEY,
  horse_name VARCHAR(100) NOT NULL,
  year_of_birth INT,
  name_of_owner VARCHAR(100),
  earnings BIGINT NOT NULL,
  rank INT,
  image_url TEXT,
  sire VARCHAR(100),
  dam VARCHAR(100),
  history TEXT
);

CREATE TABLE track_surfaces (
  id SERIAL PRIMARY KEY,
  surface VARCHAR(20),
  description TEXT
);

CREATE TABLE jockeys (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  biography TEXT
);

CREATE TABLE rides_of_jockeys (
  horse_id INT REFERENCES horses(id),
  jockey_id INT REFERENCES jockeys(id),
  PRIMARY KEY (horse_id, jockey_id)
);

CREATE TABLE horse_track_surfaces (
  horse_id INT NOT NULL REFERENCES horses(id) ON DELETE CASCADE,
  surface_id INT NOT NULL REFERENCES track_surfaces(id) ON DELETE CASCADE,
  PRIMARY KEY (horse_id, surface_id)
);

CREATE TABLE rules (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  content TEXT NOT NULL,
  source_url TEXT
);