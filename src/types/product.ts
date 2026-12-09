export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface WhiskyProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  primaryImage: string;
  primaryImageAlt: string;
  gallery: ProductGalleryImage[];
  bottleImage: string;
  alcoholPercentage?: string;
  volume?: string;
  origin?: string;
  ageStatement?: string;
  aroma: string;
  flavour: string;
  finish: string;
  tastingNotes: string[];
  ingredients?: string;
  productionProcess?: string;
  featured: boolean;
  displayOrder: number;
  availability: string;
  caskType?: string;
}
