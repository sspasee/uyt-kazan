import type { Metadata } from "next";
import Catalog from "@/components/catalog";
import { summaries } from "@/data/catalog";
import { categories } from "@/data/product";

export const metadata: Metadata = {
  title: "Каталог мебели",
  description: "Диваны, кровати, шкафы и другая мебель в каталоге салона «Уют». Поиск по названию и фильтры по категориям и цене.",
};

export default function CatalogPage() {
  return (
    <div className="shell catalog-page route">
      <div className="catalog-heading">
        <h1 className="display">Каталог</h1>
        <p>Мягкая и корпусная мебель<br />салона «Уют» в Казани.</p>
      </div>
      <Catalog products={summaries} categories={categories} />
    </div>
  );
}


