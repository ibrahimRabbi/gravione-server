

export type Tsize = {
  size: string;
  stock: number;
};

export type Tvariant = {
  color: string;
  sizes: Tsize[];
  images: string[];
};

export type Tproduct = {
  title: string;
  price: number;
  description: string;
  materials: string[];
  details: string[];
  careGuide: string;
  deliveryInfo: string;
  category: string;
  subCategory: string;
  variants: Tvariant[];
  coverImage: string;
  listing : 'features' | 'hot' | null
};



