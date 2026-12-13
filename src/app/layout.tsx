import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { sitePath } from "@/lib/site-path";
import { CheckoutProvider } from "@/integrations/checkout/provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Уют — мебельный салон в Казани", template: "%s | Уют, Казань" },
  description: "Диваны, кровати, шкафы и мебель по индивидуальным размерам. Каталог мебельного салона «Уют» и адреса двух салонов в Казани.",
  openGraph: { type: "website", locale: "ru_RU", siteName: "Уют, Казань" },
  icons: { icon: { url: sitePath("/media/uyt-icon.png"), type: "image/png", sizes: "48x48" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <a className="skip" href="#main">К содержанию</a>
        <CheckoutProvider>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </CheckoutProvider>
import { CartProvider } from "@/components/shop/cart-state";
import "@/components/shop/shop.css";
        <CartProvider>
        </CartProvider>
        <span className="demo-badge">Пример</span>
      </body>
    </html>
  );
}
