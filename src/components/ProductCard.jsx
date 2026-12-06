import React from "react";
import { formatMoney, isAvailable } from "../storage.js";

const categoryNames = {
  care: "AVTOKOSMETIKA",
  paint: "AVTOKRASKA",
};

export default function ProductCard({ product, onAdd, onOpen }) {
  const available = isAvailable(product);
  const hasDiscount = Number(product.oldPrice) > Number(product.price);
  const lowStock = product.qty > 0 && product.qty <= 5;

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
      aria-label={`${product.name} ma’lumotlarini ko‘rish`}
    >
      <div className="pi">
        {product.img ? (
          <img src={product.img} alt={product.name} />
        ) : (
          <div className="em">{product.emoji || "📦"}</div>
        )}
        {!available ? (
          <span className="badge">Tugagan</span>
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
            "Narxini so‘rang"
          )}
        </div>
        {lowStock && <div className="low">Kam qoldi: {product.qty} ta</div>}
        <button
          className="btn ghost sm"
          type="button"
          disabled={!available}
          onClick={(event) => {
            event.stopPropagation();
            onAdd(product);
          }}
        >
          + Savatchaga
        </button>
      </div>
    </article>
  );
}
