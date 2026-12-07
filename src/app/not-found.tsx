import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell simple-page route">
      <h1>Страница не найдена</h1>
      <p>Откройте каталог, чтобы найти мебель и посмотреть её характеристики.</p>
      <Link href="/catalog/" className="button dark-button">В каталог</Link>
    </div>
  );
}
