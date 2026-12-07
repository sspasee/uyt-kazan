export interface Photo {
  src: string;
  width: number;
  height: number;
}

export interface Product {
  id: number;
  slug: string;
  title: string;
  category: string;
  price: number | null;
  priceNeedsReview: boolean;
  description: string;
  details: { label: string; value: string }[];
  images: Photo[];
  source: string;
}


export type ProductSummary = Pick<Product, "id" | "slug" | "title" | "category" | "price" | "images">;
export const categories = [
  { id: "sofas", name: "Диваны и кресла" },
  { id: "bedroom", name: "Кровати и спальни" },
  { id: "storage", name: "Шкафы и гардеробные" },
  { id: "dining", name: "Столы и стулья" },
  { id: "living", name: "Гостиные и тумбы" },
  { id: "entry", name: "Прихожие" },
  { id: "kids", name: "Детские" },
  { id: "other", name: "Другая мебель" },
];

export const categoryName = (id: string) => categories.find((category) => category.id === id)?.name ?? "Мебель";
export const priceLabel = (price: number | null) =>
  price === null ? "Цена по запросу" : `${new Intl.NumberFormat("ru-RU").format(price)} ₽`;


