delete from rules;

insert into rules(title, content, source_url) values
(
  'Starts and the Starting Gate',
  'Flat races begin from a starting gate. The official starter dispatches the horses once they are set, and the off time is the moment the gate doors open. A horse becomes an official starter in a race when the gate opens in front of it.',
  'https://rtip.arizona.edu/node/8'
),
(
  'Weight and Handicaps',
  'Every horse carries an assigned weight that includes the jockey and equipment. In handicap races, officials assign different weights to the entrants based on their past form, aiming to give each horse a similar chance of winning. Other races use set weights or weight allowances set by the race conditions.',
  'https://rtip.arizona.edu/node/8'
),
(
  'Objections, Inquiries and Disqualifications',
  'If a rider, trainer or owner believes interference occurred, an objection can be lodged before the race is declared official. The stewards can also open an inquiry on their own, which is an investigation of possible interference before the result is declared official. If interference is found, the stewards can change the official order of finish, including placing the offending horse behind others.',
  'https://rtip.arizona.edu/node/8'
),
(
  'Claiming Races',
  'In a claiming race, every horse is entered with a set claiming price and may be bought for that price before the race. The claiming price is printed in the official program next to each horse.',
  'https://rtip.arizona.edu/node/8'
),
(
  'Official Rulebook: ARCI Model Rules of Racing',
  'The ARCI Model Rules of Racing are a template that US state racing commissions adapt into their own regulations. The page linked here offers the complete rules and the individual chapters, including the flat racing chapters (5 to 11).',
  'https://rtip.arizona.edu/node/8'
),
(
  'Full Rulebook (PDF, Version 11.0)',
  'The complete ARCI Model Rules of Racing, version 11.0 (2021), as a single PDF hosted by the Colorado racing regulator.',
  'https://sbg.colorado.gov/sites/sbg/files/documents/MODELRULESMASTERVERSION11.00105.pdf'
);

select id, title from rules order by id;
