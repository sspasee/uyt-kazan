import Link from "next/link";
import { community, message, phone, phoneLink } from "@/data/store";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top shell">
        <div>
          <p>Мебельный салон «Уют»</p>
          <a className="under" href={phoneLink}>{phone}</a>
        </div>
        <nav aria-label="Навигация в подвале">
          <Link href="/catalog/">Каталог</Link><Link href="/#about">О компании</Link>
          <Link href="/#delivery">Доставка</Link><Link href="/#contacts">Контакты</Link>
        </nav>
        <div>
          <a className="under" href={message}>Написать ВКонтакте</a>
          <a href={community}>Сообщество магазина</a>
        </div>
      </div>
      <div className="footer-word shell" aria-hidden="true">УЮТ<span>.</span></div>
      <div className="footer-note shell"><span>© {new Date().getFullYear()} «Уют», Казань</span><Link href="/information/">Информация о сайте</Link></div>
    </footer>
  );
}
