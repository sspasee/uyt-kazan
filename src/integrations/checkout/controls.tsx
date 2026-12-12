"use client";

import { useRef, useState } from "react";
import { message } from "@/data/store";
import { useCheckout } from "./provider";
import { checkoutSku } from "./sku.mjs";

const rubles = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", minimumFractionDigits: 0 });

function useOffer(id: number) {
  const checkout = useCheckout();
  return checkout.status === "ready" ? checkout.catalog.get(checkoutSku(id)) : undefined;
}

export function CheckoutPrice({ id, className }: { id: number; className: string }) {
  const offer = useOffer(id);
  return <p className={className}>{offer && offer.price > 0 ? rubles.format(offer.price / 100) : "Цена по запросу"}</p>;
}

export function ProductAction({ id }: { id: number }) {
  const offer = useOffer(id);
  const { configured, status, addItem, retry } = useCheckout();
  const adding = useRef(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const available = offer && offer.price > 0 && offer.stock > 0;

  async function add() {
    if (adding.current) return;
    adding.current = true;
    setBusy(true);
    setNotice("");
    try {
      await addItem(checkoutSku(id));
      setNotice("Товар добавлен в корзину");
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      adding.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="checkout-product-action" aria-busy={busy || status === "loading"}>
      {status === "loading" && !busy
        ? <button className="button dark-button" type="button" disabled>Загрузка…</button>
        : available || busy
        ? <button className="button dark-button" type="button" onClick={add} disabled={busy}>{busy ? "Добавляем…" : "В корзину"}</button>
        : <a className="button dark-button" href={message}>Узнать о наличии</a>}
      {configured && status === "offline" && (
        <button type="button" className="checkout-retry small" onClick={retry}>Повторить подключение</button>
      )}
      <span className="small" role="status">{notice}</span>
    </div>
  );
}

export function CartButton({ className }: { className: string }) {
  const { configured, status, count, error, openCart } = useCheckout();
  const opening = useRef(false);
  const [busy, setBusy] = useState(false);
  if (!configured) return null;

  async function open() {
    if (opening.current) return;
    opening.current = true;
    setBusy(true);
    try {
      await openCart();
    } finally {
      opening.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="checkout-cart">
      <button className={className} type="button" onClick={open} aria-haspopup="dialog" disabled={busy || status === "loading"}>
        {busy ? "Открываем…" : "Корзина"}{count !== null && <span className="checkout-cart-count">{count}</span>}
      </button>
      <span className="checkout-cart-error small" role="status">{error}</span>
    </div>
  );
}
