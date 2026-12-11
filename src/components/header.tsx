"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { message } from "@/data/store";
import { sitePath } from "@/lib/site-path";
import { CartButton } from "@/integrations/checkout/controls";
import BrandLogo from "./brand-logo";
import styles from "./header.module.css";

const links = [
  { href: "/catalog/", title: "Каталог" },
  { href: "/#about", title: "О компании" },
  { href: "/#delivery", title: "Доставка" },
  { href: "/#contacts", title: "Контакты" },
];

export default function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  useEffect(() => { menu.current?.close(); }, [path]);

  return (
    <header className={styles.header}>
      <div className={styles.row}>
        <Link className={styles.brand} href="/" aria-label="Мебельный салон «Уют», Казань — главная">
          <BrandLogo size={54} alt="" />
          <span><strong>Уют</strong><small>Мебельный салон · Казань</small></span>
        </Link>
        <nav className={styles.desktop} aria-label="Основная навигация">
          {links.map(({ href, title }) => href === "/catalog/"
            ? <Link key={href} href={href} aria-current={path.startsWith("/catalog") ? "page" : undefined}>{title}</Link>
            : <a key={href} href={sitePath(href)}>{title}</a>)}
        </nav>
        <div className={styles.actions}>
          <CartButton className={styles.cart} />
          <a className={styles.contact} href={message}>Связаться</a>
          <button className={styles.menu} onClick={() => menu.current?.showModal()} aria-haspopup="dialog" aria-controls="mobile-menu">Меню <span aria-hidden="true" /></button>
        </div>
      </div>
      <dialog ref={menu} className={styles.dialog} id="mobile-menu" aria-label="Меню">
        <div className={styles.dialogHead}>
          <BrandLogo size={54} />
          <button onClick={() => menu.current?.close()} className={styles.close} autoFocus>Закрыть <span aria-hidden="true">×</span></button>
        </div>
        <nav aria-label="Мобильная навигация">
          {links.map(({ href, title }) => href === "/catalog/"
            ? <Link key={href} href={href} onClick={() => menu.current?.close()}>{title}</Link>
            : <a key={href} href={sitePath(href)} onClick={() => menu.current?.close()}>{title}</a>)}
        </nav>
        <a className="button dark-button" href={message}>Написать ВКонтакте</a>
      </dialog>
    </header>
  );
}

