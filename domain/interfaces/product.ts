export interface Product {
  id: string;
  name: string;
  description: string;
  category:
    | "haircare"
    | "clothing"
    | "mugs"
    | "makeup"
    | "travel"
    | "calcado"
    | "others";
  price?: number;
  link?: string;
  image: string;
  inWishlist: boolean;
}

export interface WishlistItem {
  productId: string;
  addedAt: Date;
}
