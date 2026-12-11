import Link from "next/link";
import { categoryName, type ProductSummary } from "@/data/product";
import { CheckoutPrice, ProductAction } from "@/integrations/checkout/controls";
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
        </div>
      </Link>
      <CheckoutPrice id={product.id} className="price checkout-card-price" />
      <ProductAction id={product.id} />
    </article>
  );
}

