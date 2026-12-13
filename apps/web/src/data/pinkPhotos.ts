// Cleaner crops of some Pink Salmon dish photos. The originals are cut from the printed menu and
// still show price text or brush strokes at the edges; these versions are cropped tight to the dish.
const CLEAN = new Set(["prawn-cake", "crispy-seabass-salad", "spaghetti-kee-mao", "pork-knuckle", "tom-yum-river-prawn", "seabass-chili", "omelette-crab", "seafood-herb"]);

/** The cleaned crop of a /photos/ps-menu/ photo when there is one, otherwise the original. */
export function cleanPhoto(photo: string): string {
  const m = photo.match(/^\/photos\/ps-menu\/([\w-]+)\.jpg$/);
  return m && CLEAN.has(m[1]) ? `/photos/ps-menu/clean/${m[1]}.jpg` : photo;
}
export const hasCleanPhoto = (photo: string) => cleanPhoto(photo) !== photo;
