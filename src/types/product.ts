export interface ProductGalleryImage {
  src: string;
  alt: string;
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
  alcoholPercentage?: string;
  volume?: string;
  origin?: string;
  ageStatement?: string;
  aroma: string;
  flavour: string;
  finish: string;
  featured: boolean;
  displayOrder: number;
  caskType?: string;
}
