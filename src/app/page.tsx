import Link from "next/link";
import Motion from "@/components/motion";
import ProductCard from "@/components/product-card";
import { selectProducts } from "@/data/catalog";
import { community, message, phone, phoneLink, portfolio, post, stores } from "@/data/store";
import scenes from "@/data/scenes.json";
import { sitePath } from "@/lib/site-path";

const scene = (key: string) => scenes.find((item) => item.key === key)!;
const hero = scene("hero");
const mobile = scene("hero-mobile");
const philosophy = scene("philosophy");
const featured = selectProducts([15034288, 14720428, 15208167, 15117670, 14863350, 15356298]);
const rooms = [
  { title: "Диваны и кресла", id: "sofas", product: 14745513 },
  { title: "Кровати и спальни", id: "bedroom", product: 14720428 },
  { title: "Шкафы и гардеробные", id: "storage", product: 14466102 },
  { title: "Столы и стулья", id: "dining", product: 15117670 },
];

export default function Home() {
  return (
    <>
      <Motion />
      <section className="hero" aria-labelledby="hero-title">
        <picture className="hero-visual" data-parallax>
          <source media="(max-width: 700px)" srcSet={sitePath(mobile.image.src)} />
          <img src={sitePath(hero.image.src)} width={hero.image.width} height={hero.image.height} alt={hero.alt} fetchPriority="high" />
        </picture>
        <div className="hero-content shell">
          <h1 id="hero-title">
            <span className="mask"><span>Мебель,</span></span>
            <span className="mask"><span>с которой</span></span>
            <span className="mask"><span>хочется жить.</span></span>
          </h1>
          <p>Диваны, кровати и мебель<br className="desktop-break" /> по индивидуальным размерам.</p>
          <div className="hero-actions">
            <Link className="button light-button" href="/catalog/">Смотреть каталог</Link>
            <a className="hero-shortcut under" href="#categories">Выбрать категорию</a>
          </div>
        </div>
        <div className="hero-credit">
          <a href={post(hero.post)}>Диван «Монс» во ВКонтакте</a>
        </div>
      </section>

      <section className="shell editorial" aria-labelledby="philosophy-title">
        <div className="editorial-copy">
          <p className="section-label">Мебельный салон в Казани</p>
          <h2 id="philosophy-title" className="display" data-reveal>Уют начинается<br />с деталей.</h2>
          <p>Подбираем ткань и конфигурацию дивана, проектируем системы хранения по вашим размерам. В салоне можно рассмотреть материалы и попробовать мебель вживую.</p>
        </div>
        <figure className="editorial-photo" data-reveal>
          <div className="image-hover">
            <img src={sitePath(philosophy.image.src)} width={philosophy.image.width} height={philosophy.image.height} loading="lazy" decoding="async" alt={philosophy.alt} />
          </div>
          <figcaption><a href={post(philosophy.post)}>Фрезеровка фасада в проекте «Уюта»</a></figcaption>
        </figure>
      </section>

      <section className="rooms section-pad" aria-labelledby="categories">
        <div className="shell">
          <div className="section-head">
            <h2 id="categories" className="display" tabIndex={-1} data-reveal>Мебель для дома</h2>
            <Link href="/catalog/" className="under">Все категории</Link>
          </div>
          <div className="rooms-grid">
            {rooms.map((room) => {
              const [product] = selectProducts([room.product]);
              const photo = product?.images[0];
              return (
                <Link href={`/catalog/#category=${room.id}`} key={room.id} className="room">
                  <div className="room-photo image-hover" data-reveal>
                    {photo && <img src={sitePath(photo.src)} width={photo.width} height={photo.height} loading="lazy" decoding="async" alt={product.title} />}
                  </div>
                  <h3>{room.title}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="shell featured section-pad" aria-labelledby="featured-title">
        <div className="section-head">
          <h2 id="featured-title" className="display" data-reveal>Из каталога</h2>
          <Link href="/catalog/" className="under">Весь каталог</Link>
        </div>
        <div className="product-grid">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="gallery section-pad" aria-labelledby="gallery-title">
        <div className="shell">
          <div className="section-head">
            <h2 id="gallery-title" className="display" data-reveal>Мебель<br />в интерьерах.</h2>
            <a href={portfolio} className="under">Смотреть работы ВКонтакте</a>
          </div>
          <div className="gallery-grid">
            {[
              { key: "wardrobe", title: "Гардеробная со стеклянными фасадами" },
              { key: "living", title: "Гостиная с тумбой по индивидуальному проекту" },
              { key: "kids", title: "Рабочая зона в детской" },
            ].map(({ key, title }) => {
              const item = scene(key);
              return (
                <figure key={key} className={`gallery-${key}`} data-reveal>
                  <a className="image-hover" href={post(item.post)}>
                    <img src={sitePath(item.image.src)} width={item.image.width} height={item.image.height} alt={item.alt} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>{title}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section className="shell company section-pad" aria-labelledby="about">
        <h2 id="about" className="display" tabIndex={-1} data-reveal>О компании</h2>
        <div>
          <p className="company-lead">Более 20 лет создаём уют в Казани.</p>
          <p>В двух салонах «Уют» представлены мягкая и корпусная мебель. Для индивидуальных проектов команда выезжает на замер, помогает подобрать материалы и разрабатывает конфигурацию под помещение.</p>
          <a className="under" href={community}>Официальное сообщество</a>
        </div>
      </section>

      <section className="delivery" aria-labelledby="delivery">
        <div className="shell company">
          <h2 id="delivery" className="display" tabIndex={-1} data-reveal>Доставка<br />и сборка</h2>
          <div>
            <p>У салона можно заказать доставку, подъём и сборку. Сроки и стоимость зависят от заказа и адреса. Уточните условия у консультанта.</p>
            <a className="under" href={message}>Уточнить условия доставки</a>
          </div>
        </div>
      </section>

      <section className="shell contacts section-pad" aria-labelledby="contacts">
        <div className="section-head">
          <h2 id="contacts" className="display" tabIndex={-1} data-reveal>Ждём вас<br />в Казани.</h2>
          <div className="contacts-direct"><a className="under" href={phoneLink}>{phone}</a><a href={message} className="button dark-button">Написать ВКонтакте</a></div>
        </div>
        <div className="store-grid">
          {stores.map((store) => (
            <article key={store.address}>
              <p className="muted small">{store.name}</p>
              <h3>{store.address}</h3>
              <p>Ежедневно, 10:00–19:00</p>
              <a href={store.phoneLink}>{store.phone}</a>
              <a className="under" href={store.map}>На карте</a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
