export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  rating?: {
    rate: number;
    count: number;
  };
};