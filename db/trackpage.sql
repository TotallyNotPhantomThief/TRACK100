WITH surface_data (surface_name, description) AS (
  VALUES
    (
      'Turf',
      'A natural grass racing surface that softens with rain and moisture. Turf races typically favor tactical speed, stamina, and smooth acceleration over middle to long distances. Well-known racecourses: Ascot Racecourse, Epsom Downs, Churchill Downs (Turf Course), and ParisLongchamp.'
    ),
    (
      'Dirt',
      'A traditional racing surface made from a blend of sand, clay, and silt. Dirt tracks reward early speed and front-running pace, and can become faster or heavier (sloppy/muddy) depending on rainfall and track maintenance. Well-known racecourses: Churchill Downs, Belmont Park, Santa Anita Park, and Saratoga Race Course.'
    ),
    (
      'Synthetic',
      'An all-weather engineered surface composed of sand and synthetic fibers coated with wax, polymer, or rubber. It provides consistent footing across changing weather conditions and reduces concussive stress on horses. Well-known racecourses: Keeneland, Del Mar, Turffway Park, and Woodbine.'
    )
)
UPDATE track_surfaces AS s
SET description = d.description
FROM surface_data AS d
WHERE LOWER(TRIM(s.surface)) = LOWER(TRIM(d.surface_name));