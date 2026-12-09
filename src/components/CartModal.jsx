import React from "react";
import { formatMoney } from "../storage.js";

export default function CartModal({
  open,
  language = "uz",
  onClose,
  items,
  orderForm,
  onFormChange,
  onQuantityChange,
  onSubmit,
}) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const copy = {
    uz: {
      back:"Saytga qaytish", cart:"Savatcha", pieces:"dona", products:"Mahsulotlar",
      check:"Buyurtmani tekshiring", ask:"Narxi so‘raladi", info:"Buyurtma ma’lumotlari",
      name:"Ismingiz", phone:"Telefon raqamingiz", address:"Yetkazib berish manzili",
      total:"Jami", askTotal:"Narxini so‘rang", wa:"Tasdiqlash va WhatsApp",
      tg:"Tasdiqlash va Telegram", empty:"Savatcha hozircha bo‘sh",
      emptyText:"Mahsulotlardan birini tanlang va bu yerga qo‘shing",
      continue:"Xaridni davom ettirish", confirm:"Buyurtmani tasdiqlaysizmi?",
      decrease:"sonini kamaytirish", increase:"sonini oshirish",
    },
    en: {
      back:"Back to website", cart:"Cart", pieces:"items", products:"Products",
      check:"Review your order", ask:"Price on request", info:"Order information",
      name:"Your name", phone:"Your phone number", address:"Delivery address",
      total:"Total", askTotal:"Ask for price", wa:"Confirm with WhatsApp",
      tg:"Confirm with Telegram", empty:"Your cart is empty",
      emptyText:"Choose a product and add it here",
      continue:"Continue shopping", confirm:"Confirm the order?",
      decrease:"decrease quantity", increase:"increase quantity",
    },
    ru: {
      back:"Вернуться на сайт", cart:"Корзина", pieces:"шт.", products:"Товары",
      check:"Проверьте заказ", ask:"Цена по запросу", info:"Данные заказа",
      name:"Ваше имя", phone:"Номер телефона", address:"Адрес доставки",
      total:"Итого", askTotal:"Уточнить цену", wa:"Подтвердить через WhatsApp",
      tg:"Подтвердить через Telegram", empty:"Корзина пока пуста",
      emptyText:"Выберите товар и добавьте его сюда",
      continue:"Продолжить покупки", confirm:"Подтвердить заказ?",
      decrease:"уменьшить количество", increase:"увеличить количество",
    },
  }[language];

  return (
    <div className="cart-page" id="cartM">
      <header className="cart-header">
        <button
          className="cart-back"
          type="button"
          aria-label={copy.back}
          onClick={onClose}
        >
          ← {copy.back}
        </button>
        <div>
          <small>CARSOL AUTO</small>
          <h1>🛒 {copy.cart}</h1>
        </div>
        <b>{items.reduce((sum, item) => sum + item.qty, 0)} {copy.pieces}</b>
      </header>

      <main className="cart-layout">
        {items.length ? (
          <>
            <section className="cart-items-card">
              <div className="cart-section-heading">
                <h2>{copy.products}</h2>
                <span>{copy.check}</span>
              </div>
              {items.map((item) => (
                <div className="cart-page-row" key={item.id}>
                  <div className="cart-product-icon">📦</div>
                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <small>
                      {item.price > 0
                        ? formatMoney(item.price)
                        : copy.ask}
                    </small>
                  </div>
                  <div className="cart-quantity">
                    <button
                      type="button"
                      aria-label={`${item.name} ${copy.decrease}`}
                      onClick={() => onQuantityChange(item.id, -1)}
                    >
                      −
                    </button>
                    <b>{item.qty}</b>
                    <button
                      type="button"
                      aria-label={`${item.name} ${copy.increase}`}
                      onClick={() => onQuantityChange(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </section>

            <aside className="cart-checkout-card">
              <h2>{copy.info}</h2>
              <form
                className="f"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (
                    window.confirm(
                      `${copy.confirm} `
                    )
                  ) {
                    onSubmit(event);
                  }
                }}
              >
                <input
                  autoComplete="name"
                  placeholder={copy.name}
                  required
                  value={orderForm.name}
                  onChange={(event) => onFormChange("name", event.target.value)}
                />
                <input
                  autoComplete="tel"
                  type="tel"
                  placeholder={copy.phone}
                  required
                  value={orderForm.phone}
                  onChange={(event) => onFormChange("phone", event.target.value)}
                />
                <input
                  autoComplete="street-address"
                  placeholder={copy.address}
                  value={orderForm.address}
                  onChange={(event) => onFormChange("address", event.target.value)}
                />
                <div className="cart-total">
                  <span>{copy.total}</span>
                  <b>{total > 0 ? formatMoney(total) : copy.askTotal}</b>
                </div>
                <button className="btn" type="submit" data-order-kind="wa">
                  {copy.wa}
                </button>
                <button
                  className="btn ghost"
                  type="submit"
                  data-order-kind="tg"
                >
                  {copy.tg}
                </button>
              </form>
            </aside>
          </>
        ) : (
          <section className="cart-empty">
            <span>🛒</span>
            <h2>{copy.empty}</h2>
            <p>{copy.emptyText}</p>
            <button className="btn" type="button" onClick={onClose}>
              {copy.continue}
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
