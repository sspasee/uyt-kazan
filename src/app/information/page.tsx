import type { Metadata } from "next";
import { community, market, message } from "@/data/store";

export const metadata: Metadata = { title: "Информация о сайте" };

export default function Information() {
  return (
    <div className="shell simple-page route">
      <h1>Информация о сайте</h1>
      <p>Цены указаны по данным <a className="under" href={market}>витрины ВКонтакте</a>. Итоговую стоимость, комплектацию и наличие уточняйте в салоне.</p>
      <p>Оформление заказа и консультации проходят напрямую через <a className="under" href={community}>сообщество «Уют»</a> или по телефону. На сайте нет формы заказа и онлайн-оплаты.</p>
      <p>По вопросам о материалах сайта <a className="under" href={message}>напишите салону</a>.</p>
    </div>
  );
}
