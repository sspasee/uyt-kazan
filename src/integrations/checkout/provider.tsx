"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface CatalogItem {
  sku: string;
  price: number;
  stock: number;
}

interface Cart {
  id: string;
  version: number;
  items: { quantity: number }[];
}

interface Client {
  init(): Promise<Client>;
  request(path: "/products"): Promise<CatalogItem[]>;
  getCart(): Promise<Cart>;
  addItem(sku: string, quantity: number): Promise<Cart>;
  openCart(mode: "drawer"): Promise<void>;
}

const base = process.env.NEXT_PUBLIC_CHECKOUT_URL;
const key = process.env.NEXT_PUBLIC_CHECKOUT_STORE_KEY;
const configured = Boolean(base && key);
let clientPromise: Promise<Client> | undefined;

let sdkAttempt = 0;

function connect() {
  clientPromise ??= (async () => {
    if (!base || !key) throw new Error("Корзина недоступна");
    const url = new URL("/sdk.mjs", base);
    // A failed module import can stay cached until the page is reloaded.
    if (sdkAttempt) url.searchParams.set("retry", String(sdkAttempt));
    const { CheckoutClient } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url.href).catch((error: unknown) => {
      sdkAttempt++;
      throw error;
    }) as {
      CheckoutClient: new (options: { base: string; key: string }) => Client;
    };
    return new CheckoutClient({ base, key }).init();
  })().catch((error: unknown) => {
    clientPromise = undefined;
    throw error;
  });
  return clientPromise;
}

interface Checkout {
  configured: boolean;
  status: "loading" | "ready" | "offline";
  catalog: ReadonlyMap<string, CatalogItem>;
  count: number | null;
  error: string;
  addItem(sku: string): Promise<void>;
  openCart(): Promise<void>;
  retry(): void;
}

const CheckoutContext = createContext<Checkout | null>(null);

function responseStatus(error: unknown) {
  return (error as { status?: number } | null)?.status;
}

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Checkout["status"]>(configured ? "loading" : "offline");
  const [catalog, setCatalog] = useState<Checkout["catalog"]>(() => new Map());
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState("");
  const lastCart = useRef<Cart | null>(null);
  const catalogRequest = useRef(0);

  const updateCart = useCallback((cart: Cart) => {
    if (lastCart.current?.id === cart.id && lastCart.current.version > cart.version) return;
    lastCart.current = cart;
    setCount(cart.items.reduce((total, item) => total + item.quantity, 0));
    setError("");
  }, []);

  const refreshCatalog = useCallback(async () => {
    const request = ++catalogRequest.current;
    try {
      const client = await connect();
      const items = await client.request("/products");
      if (request !== catalogRequest.current) return;
      setCatalog(new Map(items.map((item) => [item.sku, item])));
      setStatus("ready");
    } catch {
      if (request === catalogRequest.current) setStatus("offline");
    }
  }, []);

  const refreshCart = useCallback(async () => {
    try {
      updateCart(await (await connect()).getCart());
    } catch (error) {
      if (responseStatus(error) === 401) clientPromise = undefined;
      setError("Корзина недоступна. Попробуйте открыть её снова.");
    }
  }, [updateCart]);

  useEffect(() => {
    if (!configured) return;
    function onCart(event: Event) {
      updateCart((event as CustomEvent<Cart>).detail);
      void refreshCatalog();
    }
    function onError(event: Event) {
      if (responseStatus((event as CustomEvent<unknown>).detail) === 401) clientPromise = undefined;
      setError("Не удалось обновить корзину. Попробуйте открыть её снова.");
      void refreshCatalog();
    }
    function refresh() {
      void refreshCatalog();
      void refreshCart();
    }
    window.addEventListener("checkout:cart", onCart);
    window.addEventListener("checkout:error", onError);
    window.addEventListener("focus", refresh);
    window.addEventListener("online", refresh);
    refresh();
    return () => {
      window.removeEventListener("checkout:cart", onCart);
      window.removeEventListener("checkout:error", onError);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("online", refresh);
    };
  }, [refreshCart, refreshCatalog, updateCart]);

  function retry() {
    setStatus("loading");
    setError("");
    void refreshCatalog();
    void refreshCart();
  }

  async function addItem(sku: string) {
    try {
      await (await connect()).addItem(sku, 1);
    } catch (error) {
      if (responseStatus(error) === 401) clientPromise = undefined;
      void refreshCatalog();
      void refreshCart();
      throw new Error(responseStatus(error) === 409
        ? "Наличие изменилось. Проверьте корзину или уточните наличие."
        : "Не удалось подтвердить добавление. Проверьте корзину.");
    }
  }

  async function openCart() {
    setError("");
    try {
      const client = await connect();
      await client.openCart("drawer");
      void refreshCatalog();
    } catch (error) {
      if (responseStatus(error) === 401) clientPromise = undefined;
      setError("Не удалось открыть корзину. Попробуйте ещё раз.");
    }
  }

  return (
    <CheckoutContext.Provider value={{ configured, status, catalog, count, error, addItem, openCart, retry }}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const checkout = useContext(CheckoutContext);
  if (!checkout) throw new Error("CheckoutProvider is missing");
  return checkout;
}
