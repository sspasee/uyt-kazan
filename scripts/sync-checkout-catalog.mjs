import { readFile } from "node:fs/promises";
import { checkoutSku } from "../src/integrations/checkout/sku.mjs";

function url(name) {
  const parsed = new URL(process.env[name]);
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname);
  if ((parsed.protocol !== "https:" && !(loopback && parsed.protocol === "http:")) ||
      parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error(`${name}: нужен URL на HTTPS или локальный HTTP`);
  }
  return parsed;
}

async function main() {
  const storefront = url("CHECKOUT_STOREFRONT_URL");
  if (!storefront.pathname.endsWith("/")) storefront.pathname += "/";
  const products = JSON.parse(await readFile(new URL("../src/data/products.json", import.meta.url), "utf8"));
  const seen = new Set();
  const rows = products.map(({ id, title, price, priceNeedsReview, images }) => {
    if (!Number.isSafeInteger(id) || id < 1 || seen.has(id)) throw new Error(`Некорректный ID товара: ${id}`);
    seen.add(id);
    const cents = price !== null && priceNeedsReview === false ? Math.round(price * 100) : 0;
    if (!Number.isSafeInteger(cents) || cents < 0 || cents > 999999999) throw new Error(`Некорректная цена: ${id}`);
    const photo = images[0]?.src;
    if (photo && !photo.startsWith("/media/")) throw new Error(`Некорректный путь к фото: ${id}`);
    return {
      sku: checkoutSku(id),
      title,
      price: cents,
      original: cents,
      stock: 0,
      image: photo ? new URL(photo.slice(1), storefront).href : "",
      variant: "",
    };
  });

  if (process.argv.includes("--dry-run")) {
    console.log(JSON.stringify({ products: rows.length, positivePrices: rows.filter((row) => row.price > 0).length, initialStock: 0 }));
    return;
  }

  const api = url("CHECKOUT_API_URL");
  const { CHECKOUT_STORE_ID: id, CHECKOUT_SERVER_KEY: secret } = process.env;
  if (!id || !secret) throw new Error("Задайте CHECKOUT_STORE_ID и CHECKOUT_SERVER_KEY");
  const endpoint = new URL(`/api/v1/manage/${encodeURIComponent(id)}/products?preserve_commerce=true`, api);
  const response = await fetch(endpoint, {
    method: "PUT",
    redirect: "error",
    signal: AbortSignal.timeout(30000),
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
    body: JSON.stringify(rows),
  });
  if (!response.ok) throw new Error(`Импорт отклонён, HTTP ${response.status}`);
  const result = await response.json();
  if (result.count !== rows.length) throw new Error("Сервер не подтвердил обработку всего каталога");
  console.log(`Обработано товаров: ${result.count}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "Импорт завершился ошибкой");
  process.exitCode = 1;
});
