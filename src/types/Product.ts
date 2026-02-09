export type Category =
  | "Frescos"
  | "Despensa"
  | "Congelados"
  | "Bebidas"
  | "Limpieza";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  imageUrl: string;
}

export interface FilterOptions {
  category: Category | "Todos";
  minPrice: number;
  maxPrice: number;
  searchTerm: string;
}
