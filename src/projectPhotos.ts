const descriptions: Record<string, string> = {
  '/projects/loft-bath.webp': 'Whirlpool bath beneath the sloping roof beside a skylight',
  '/projects/whirlpool-bath.webp': 'Tiled bath surround and glass rainfall shower',
  '/projects/loft-shower.webp': 'Walk-in shower opposite a dark vanity unit',
  '/projects/loft-bathroom.webp': 'Loft bathroom with a roof window and separate bath and shower',
  '/projects/curved-shower.webp': 'Curved glass shower enclosure beside a wall-mounted basin',
  '/projects/corner-shower.webp': 'Corner shower and illuminated mirror against stone-effect tiles',
  '/projects/floating-vanity.webp': 'Floating grey vanity beneath a backlit mirror',
  '/projects/recessed-shelves.webp': 'Recessed tiled shelves above a wall-hung toilet',
  '/projects/stair-landing.webp': 'Oak landing with black balusters and cascading globe lights',
  '/projects/stair-skylight.webp': 'View up the stairwell towards pendant lights and a roof window',
  '/projects/kitchen-hall.webp': 'Oak staircase and under-stair cupboards opening onto the kitchen',
  '/projects/kitchen-entrance.webp': 'Kitchen island and pendant lights seen from the hallway',
  '/projects/oak-stairs.webp': 'Oak stair rail and black metal spindles below a skylight',
  '/projects/kitchen-diner.webp': 'Open-plan kitchen with pale floor tiles and built-in wine storage',
  '/projects/kitchen-island.webp': 'Painted kitchen island beside a timber post and curved cabinetry',
};

export function photoAlt(src: string, fallback: string) {
  return descriptions[src] ?? fallback;
}

export function thumbnail(src: string) {
  return descriptions[src] ? src.replace('.webp', '-small.webp') : src;
}
