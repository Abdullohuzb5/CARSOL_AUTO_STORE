import React from "react";
import { formatMoney } from "../storage.js";

export default function CartModal({
  open,
  onClose,
  items,
  orderForm,
  onFormChange,
  onQuantityChange,
  onSubmit,
}) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-page" id="cartM">
      <header className="cart-header">
        <button
          className="cart-back"
          type="button"
          aria-label="Saytga qaytish"
          onClick={onClose}
        >
          ← Saytga qaytish
        </button>
        <div>
          <small>CARSOL AUTO</small>
          <h1>🛒 Savatcha</h1>
        </div>
        <b>{items.reduce((sum, item) => sum + item.qty, 0)} dona</b>
      </header>

      <main className="cart-layout">
        {items.length ? (
          <>
            <section className="cart-items-card">
              <div className="cart-section-heading">
                <h2>Mahsulotlar</h2>
                <span>Buyurtmani tekshiring</span>
              </div>
              {items.map((item) => (
                <div className="cart-page-row" key={item.id}>
                  <div className="cart-product-icon">📦</div>
                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <small>
                      {item.price > 0
                        ? formatMoney(item.price)
                        : "Narxi so‘raladi"}
                    </small>
                  </div>
                  <div className="cart-quantity">
                    <button
                      type="button"
                      aria-label={`${item.name} sonini kamaytirish`}
                      onClick={() => onQuantityChange(item.id, -1)}
                    >
                      −
                    </button>
                    <b>{item.qty}</b>
                    <button
                      type="button"
                      aria-label={`${item.name} sonini oshirish`}
                      onClick={() => onQuantityChange(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </section>

            <aside className="cart-checkout-card">
              <h2>Buyurtma ma’lumotlari</h2>
              <form
                className="f"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (
                    window.confirm(
                      "Buyurtmani tasdiqlaysizmi? Zakaz admin panelga yuboriladi."
                    )
                  ) {
                    onSubmit(event);
                  }
                }}
              >
                <input
                  autoComplete="name"
                  placeholder="Ismingiz"
                  required
                  value={orderForm.name}
                  onChange={(event) => onFormChange("name", event.target.value)}
                />
                <input
                  autoComplete="tel"
                  type="tel"
                  placeholder="Telefon raqamingiz"
                  required
                  value={orderForm.phone}
                  onChange={(event) => onFormChange("phone", event.target.value)}
                />
                <input
                  autoComplete="street-address"
                  placeholder="Yetkazib berish manzili"
                  value={orderForm.address}
                  onChange={(event) => onFormChange("address", event.target.value)}
                />
                <div className="cart-total">
                  <span>Jami</span>
                  <b>{total > 0 ? formatMoney(total) : "Narxini so‘rang"}</b>
                </div>
                <button className="btn" type="submit" data-order-kind="wa">
                  Tasdiqlash va WhatsApp
                </button>
                <button
                  className="btn ghost"
                  type="submit"
                  data-order-kind="tg"
                >
                  Tasdiqlash va Telegram
                </button>
              </form>
            </aside>
          </>
        ) : (
          <section className="cart-empty">
            <span>🛒</span>
            <h2>Savatcha hozircha bo‘sh</h2>
            <p>Mahsulotlardan birini tanlang va bu yerga qo‘shing.</p>
            <button className="btn" type="button" onClick={onClose}>
              Xaridni davom ettirish
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
