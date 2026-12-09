import React from "react";
import { formatMoney, isAvailable } from "../storage.js";

const categoryNames = {
  care: "AVTOKOSMETIKA",
  paint: "AVTOKRASKA",
};

export default function ProductCard({ product, onAdd, onOpen, language = "uz" }) {
  const available = isAvailable(product);
  const hasDiscount = Number(product.oldPrice) > Number(product.price);
  const lowStock = product.qty > 0 && product.qty <= 5;
  const copy = {
    uz: { soldOut: "Tugagan", askPrice: "Narxini so‘rang", low: "Kam qoldi:", add: "+ Savatchaga", details: "ma’lumotlarini ko‘rish" },
    en: { soldOut: "Sold out", askPrice: "Ask for price", low: "Low stock:", add: "+ Add to cart", details: "view details" },
    ru: { soldOut: "Нет в наличии", askPrice: "Уточнить цену", low: "Мало осталось:", add: "+ В корзину", details: "посмотреть информацию" },
  }[language];

  return (
    <article
      className="p"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(product)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(product);
        }
      }}
      aria-label={`${product.name} ${copy.details}`}
    >
      <div className="pi">
        {product.img ? (
          <img src={product.img} alt={product.name} />
        ) : (
          <div className="em">{product.emoji || "📦"}</div>
        )}
        {!available ? (
          <span className="badge">{copy.soldOut}</span>
        ) : (
          hasDiscount && (
            <span className="badge sale">
              −{Math.round((1 - product.price / product.oldPrice) * 100)}%
            </span>
          )
        )}
      </div>
      <div className="pn">
        <small>
          {categoryNames[product.cat] || ""}
          <span className="product-code">{product.code}</span>
        </small>
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <div className={`price ${product.price > 0 ? "" : "ask"}`}>
          {product.price > 0 ? (
            <>
              {hasDiscount && (
                <span className="s-old">{formatMoney(product.oldPrice)}</span>
              )}
              {formatMoney(product.price)}
            </>
          ) : (
            copy.askPrice
          )}
        </div>
        {lowStock && <div className="low">{copy.low} {product.qty}</div>}
        <button
          className="btn ghost sm"
          type="button"
          disabled={!available}
          onClick={(event) => {
            event.stopPropagation();
            onAdd(product);
          }}
        >
          {copy.add}
        </button>
      </div>
    </article>
  );
}
