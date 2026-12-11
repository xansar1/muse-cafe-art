export type GalleryImage = {
  src: string;
  alt: string;
  group: "Interior" | "Food" | "Coffee" | "Art" | "Experiences";
};

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600&q=88",
    alt: "Warm contemporary café interior",
    group: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1600&q=88",
    alt: "Artistically plated dining",
    group: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1600&q=88",
    alt: "Coffee preparation in a café",
    group: "Coffee",
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&q=88",
    alt: "Gallery-inspired creative space",
    group: "Art",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=88",
    alt: "Elegant dining atmosphere",
    group: "Experiences",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&q=88",
    alt: "Contemporary café ambience",
    group: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=1600&q=88",
    alt: "Refined sweet plate",
    group: "Food",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=88",
    alt: "Coffee served at a table",
    group: "Coffee",
  },
];

