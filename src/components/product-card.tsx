import Link from "next/link";
import { categoryName, priceLabel, type ProductSummary } from "@/data/product";
import { sitePath } from "@/lib/site-path";

export default function ProductCard({ product, heading: Heading = "h3" }: { product: ProductSummary; heading?: "h2" | "h3" }) {
  const photo = product.images[0];
  return (
    <article className="product-card">
      <Link href={`/catalog/${product.slug}/`} className="product-link">
        <div className="product-photo image-hover">
          {photo && <img src={sitePath(photo.src)} width={photo.width} height={photo.height} loading="lazy" decoding="async" alt="" />}
        </div>
        <div className="product-copy">
          <p className="small muted">{categoryName(product.category)}</p>
          <Heading>{product.title}</Heading>
          <p className="price">{priceLabel(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}

