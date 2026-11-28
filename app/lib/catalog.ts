/**
 * The furniture catalogue: 10 example pieces with a name, description,
 * price and photo. A plain data file, so it works locally and on Vercel with no setup;
 * edit it to add or change pieces.
 *
 * Photos are in public/catalog/. All are CC0 (free to use, no attribution
 * required) from the WordPress Photo Directory; `source` links to each one.
 */
export type CatalogItem = {
  id: string
  name: string
  description: string
  /** Path under public/, e.g. "/catalog/armchair-yellow.jpg" */
  image: string
  category: string
  /** Asking price in euros (second-hand). */
  price: number
  /** Where the photo comes from (all CC0). */
  source: string
}

export const CATALOG: CatalogItem[] = [
  {
    id: "armchair-yellow",
    name: "Yellow upholstered armchair",
    description:
      "Mid-century style armchair in mustard-yellow fabric with tapered wooden legs. A comfortable, high-backed seat for a reading corner.",
    image: "/catalog/armchair-yellow.jpg",
    category: "Armchairs",
    price: 60,
    source: "https://wordpress.org/photos/photo/72067d80e4/",
  },
  {
    id: "rattan-chair",
    name: "Rattan armchair",
    description:
      "Woven rattan armchair with a rounded open back and a terracotta-coloured frame. Light and sturdy, for indoors or a covered balcony.",
    image: "/catalog/rattan-chair.jpg",
    category: "Chairs",
    price: 45,
    source: "https://wordpress.org/photos/photo/625654baec/",
  },
  {
    id: "sofa-beige",
    name: "Beige fabric sofa",
    description:
      "Soft beige fabric sofa with deep seat cushions, shown with patterned throw pillows. Easy to fit into most living rooms.",
    image: "/catalog/sofa-beige.jpg",
    category: "Sofas",
    price: 180,
    source: "https://wordpress.org/photos/photo/836ae02205/",
  },
  {
    id: "coffee-table-round",
    name: "Round wooden coffee table",
    description:
      "Round solid-wood coffee table with a warm natural finish and splayed legs. Shown in front of a navy sofa.",
    image: "/catalog/coffee-table-round.jpg",
    category: "Tables",
    price: 55,
    source: "https://wordpress.org/photos/photo/58767b0267/",
  },
  {
    id: "bar-table-set",
    name: "High table with bar chairs",
    description:
      "White metal high table with three matching bar chairs and lilac seat pads. A compact dining set for a kitchen or small terrace.",
    image: "/catalog/bar-table-set.jpg",
    category: "Tables",
    price: 90,
    source: "https://wordpress.org/photos/photo/70263b9622/",
  },
  {
    id: "desk-office",
    name: "White desk with office chair",
    description:
      "Long white desk with a black ergonomic office chair on wheels. Plenty of room for a monitor and a laptop side by side.",
    image: "/catalog/desk-office.jpg",
    category: "Desks",
    price: 120,
    source: "https://wordpress.org/photos/photo/189666a0ac/",
  },
  {
    id: "bookshelf-wood",
    name: "Wooden bookshelf",
    description:
      "Simple pine bookshelf with open shelves and no back panel. Fits against a wall for books, plants or storage boxes.",
    image: "/catalog/bookshelf-wood.jpg",
    category: "Storage",
    price: 25,
    source: "https://wordpress.org/photos/photo/583682723b/",
  },
  {
    id: "wardrobe-vintage",
    name: "Vintage carved wardrobe",
    description:
      "Antique two-door wooden wardrobe with richly carved panels and a decorative cornice. A statement piece with plenty of hanging space.",
    image: "/catalog/wardrobe-vintage.jpg",
    category: "Storage",
    price: 240,
    source: "https://wordpress.org/photos/photo/6006549d6b/",
  },
  {
    id: "single-bed",
    name: "Single bed with carved headboard",
    description:
      "Dark wooden single bed frame with an ornate carved headboard. A classic look for a guest room or a child's room.",
    image: "/catalog/single-bed.jpg",
    category: "Beds",
    price: 80,
    source: "https://wordpress.org/photos/photo/380694bec9/",
  },
  {
    id: "floor-lamp-black",
    name: "Black floor lamp",
    description:
      "Tall floor lamp with a black cylindrical fabric shade on a slim metal stand. Gives a warm, diffused light.",
    image: "/catalog/floor-lamp-black.jpg",
    category: "Lighting",
    price: 30,
    source: "https://wordpress.org/photos/photo/60768db8ea/",
  },
]
