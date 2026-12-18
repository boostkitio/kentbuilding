function photo(name: string, alt: string) {
  return { src: `/projects/${name}.webp`, alt };
}

// Four shots of the adjoining stairs and kitchen were explicitly supplied in
// both the New Build House and New Build Kitchen sets. Share the same files.
export const photos = {
  loftBath: photo('loft-bath', 'Whirlpool bath beneath the sloping roof beside a skylight'),
  whirlpoolBath: photo('whirlpool-bath', 'Tiled bath surround and glass rainfall shower'),
  loftShower: photo('loft-shower', 'Walk-in shower opposite a dark vanity unit'),
  loftBathroom: photo('loft-bathroom', 'Loft bathroom with a roof window and separate bath and shower'),
  curvedShower: photo('curved-shower', 'Curved glass shower enclosure beside a wall-mounted basin'),
  cornerShower: photo('corner-shower', 'Corner shower and illuminated mirror against stone-effect tiles'),
  floatingVanity: photo('floating-vanity', 'Floating grey vanity beneath a backlit mirror'),
  recessedShelves: photo('recessed-shelves', 'Recessed tiled shelves above a wall-hung toilet'),
  stairLanding: photo('stair-landing', 'Oak landing with black balusters and cascading globe lights'),
  stairSkylight: photo('stair-skylight', 'View up the stairwell towards pendant lights and a roof window'),
  kitchenHall: photo('kitchen-hall', 'Oak staircase and under-stair cupboards opening onto the kitchen'),
  kitchenEntrance: photo('kitchen-entrance', 'Kitchen island and pendant lights seen from the hallway'),
  oakStairs: photo('oak-stairs', 'Oak stair rail and black metal spindles below a skylight'),
  kitchenDiner: photo('kitchen-diner', 'Open-plan kitchen with pale floor tiles and built-in wine storage'),
  kitchenIsland: photo('kitchen-island', 'Painted kitchen island beside a timber post and curved cabinetry'),
};

const descriptions = new Map(Object.values(photos).map(({ src, alt }) => [src, alt]));

export function photoAlt(src: string, fallback: string) {
  return descriptions.get(src) ?? fallback;
}

export function thumbnail(src: string) {
  return src.startsWith('/projects/') ? src.replace(/\.webp$/, '-small.webp') : src;
}
