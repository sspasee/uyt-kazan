import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/product-card";
import ProductGallery from "@/components/product-gallery";
import { products } from "@/data/catalog";
import { categoryName, priceLabel } from "@/data/product";
import { message } from "@/data/store";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  return {
    title: product.title,
    description: `${product.title} в каталоге салона «Уют». ${priceLabel(product.price)}. Казань.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <div className="shell detail-page route">
      <nav className="breadcrumbs" aria-label="Положение в каталоге">
        <Link href="/">Главная</Link><span aria-hidden="true">/</span>
        <Link href="/catalog/">Каталог</Link><span aria-hidden="true">/</span>
        <Link href={`/catalog/#category=${product.category}`}>{categoryName(product.category)}</Link>
      </nav>
      <section className="detail-grid">
        <ProductGallery key={product.id} photos={product.images} title={product.title} />
        <div className="detail-content">
          <h1 className="display">{product.title}</h1>
          <p className="detail-price">{priceLabel(product.price)}</p>
          {product.price !== null && <p className="small muted">{product.priceNeedsReview ? "Цена из ВКонтакте. Уточните стоимость и комплектацию перед заказом." : "Цена опубликована в витрине ВКонтакте."}</p>}
          <a className="button dark-button" href={message}>Узнать о наличии</a>
          {product.description && <div className="detail-description">
            <h2>Описание</h2>
            <p>{product.description}</p>
          </div>}
          {product.details.length > 0 && <div className="detail-description">
            <h2>Характеристики</h2>
            <dl>{product.details.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
          </div>}
          <a className="under source-link" href={product.source}>Карточка товара ВКонтакте</a>
        </div>
      </section>
      {related.length > 0 && <section className="related" aria-labelledby="related-title">
        <div className="section-head"><h2 className="display" id="related-title">Похожие товары</h2><Link className="under" href={`/catalog/#category=${product.category}`}>Вся категория</Link></div>
        <div className="product-grid">{related.map((p) => <ProductCard product={p} key={p.id} />)}</div>
      </section>}
    </div>
  );
}
