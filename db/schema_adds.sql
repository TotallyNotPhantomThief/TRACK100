
alter table horses
  add column rank int,
  add column image_url text,
  add column sire varchar(100),
  add column dam varchar(100),
  add column history text;

alter table jockeys
  add column biography text;

alter table track_surfaces
  add column description text;

create table rules(
  id serial primary key,
  title varchar(150) not null,
  content text not null,
  source_url text
);