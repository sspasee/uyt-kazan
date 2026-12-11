"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "./product-card";
import type { ProductSummary } from "@/data/product";
import { useCheckout } from "@/integrations/checkout/provider";
import { checkoutSku } from "@/integrations/checkout/sku.mjs";
import styles from "./catalog.module.css";

const empty = { category: "", q: "", min: "", max: "", sort: "" };
const normalize = (value: string) => value.toLocaleLowerCase("ru").replace(/ё/g, "е").trim();
const plural = new Intl.PluralRules("ru");

export default function Catalog({ products, categories }: {
  products: ProductSummary[];
  categories: { id: string; name: string }[];
}) {
  const [filters, setFilters] = useState(empty);
  const [limit, setLimit] = useState(24);
  const { status, catalog } = useCheckout();
  const livePrices = status === "ready";

  useEffect(() => {
    const read = () => {
      const current = new URLSearchParams(location.hash.slice(1));
      setFilters({
        category: categories.find(({ id }) => id === current.get("category"))?.id ?? "",
        q: current.get("q") ?? "",
        min: current.get("min") ?? "",
        max: current.get("max") ?? "",
        sort: ["asc", "desc"].includes(current.get("sort") ?? "") ? current.get("sort")! : "",
      });
      setLimit(24);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [categories]);

  function update(next: typeof empty) {
    setFilters(next);
    setLimit(24);
    const params = new URLSearchParams();
    Object.entries(next).forEach(([name, value]) => { if (value) params.set(name, value); });
    history.replaceState(history.state, "", location.pathname + location.search + (params.size ? "#" + params.toString() : ""));
  }

  const min = filters.min === "" ? 0 : Number(filters.min);
  const max = filters.max === "" ? Infinity : Number(filters.max);
  const invalid = livePrices && (min > max || min < 0 || max < 0);
  const results = useMemo(() => {
    if (invalid) return [];
    const query = normalize(filters.q);
    const price = (id: number) => catalog.get(checkoutSku(id))?.price || null;
    const found = products.filter((p) => {
      if (filters.category && p.category !== filters.category) return false;
      if (query && !normalize(p.title).includes(query)) return false;
      if (livePrices && (filters.min || filters.max)) {
        const cents = price(p.id);
        return cents !== null && cents / 100 >= min && cents / 100 <= max;
      }
      return true;
    });
    if (livePrices && filters.sort) found.sort((a, b) => {
      const first = price(a.id);
      const second = price(b.id);
      if (first === null) return second === null ? 0 : 1;
      if (second === null) return -1;
      return filters.sort === "asc" ? first - second : second - first;
    });
    return found;
  }, [catalog, filters, invalid, livePrices, min, max, products]);
  const count = plural.select(results.length);
  const active = Object.values(filters).some(Boolean);

  return (
    <>
      <div className={styles.filters}>
        <fieldset className={styles.categories}>
          <legend className="sr-only">Категория</legend>
          {[{ id: "", name: "Все товары" }, ...categories].map(({ id, name }) => (
            <button type="button" className={styles.category} aria-pressed={filters.category === id} key={id} onClick={() => update({ ...filters, category: id })}>{name}</button>
          ))}
        </fieldset>
        <div className={styles.controls}>
          <label className={styles.search}>Поиск по названию
            <input type="search" value={filters.q} placeholder="Например, «Диван»" onChange={(e) => update({ ...filters, q: e.target.value })} />
          </label>
          <fieldset className={styles.priceFields} disabled={!livePrices}>
            <legend>Цена, ₽</legend>
            <label><span className="sr-only">Цена от</span><input type="number" min="0" inputMode="numeric" placeholder="От" aria-invalid={invalid} value={filters.min} onChange={(e) => update({ ...filters, min: e.target.value })} /></label>
            <label><span className="sr-only">Цена до</span><input type="number" min="0" inputMode="numeric" placeholder="До" aria-invalid={invalid} value={filters.max} onChange={(e) => update({ ...filters, max: e.target.value })} /></label>
          </fieldset>
          <label className={styles.sort}>Сортировка
            <select value={filters.sort} disabled={!livePrices} onChange={(e) => update({ ...filters, sort: e.target.value })}>
              <option value="">По порядку витрины</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
            </select>
          </label>
        </div>
        {invalid && <p className={styles.error} role="alert">Укажите неотрицательные цены. Цена «От» должна быть меньше или равна цене «До».</p>}
      </div>
      <div className={styles.summary}>
        <p role="status">{results.length} {count === "one" ? "позиция" : count === "few" ? "позиции" : "позиций"}</p>
        {active && <button className="text-button under" onClick={() => update(empty)}>Сбросить фильтры</button>}
      </div>
      {results.length ? (
        <div className="product-grid">
          {results.slice(0, limit).map((product) => <ProductCard product={product} key={product.id} heading="h2" />)}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>Мебель не найдена</h2>
          <p>Измените запрос, категорию или диапазон цен.</p>
        </div>
      )}
      {results.length > limit && <div className={styles.more}><button type="button" className="button dark-button" onClick={() => setLimit((value) => value + 24)}>Показать ещё</button></div>}
    </>
  );
}

