import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

function ResponsiveSite() {
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 600px)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 600px)");
    const updateViewport = (event) => setIsMobile(event.matches);

    media.addEventListener("change", updateViewport);
    return () => {
      media.removeEventListener("change", updateViewport);
    };
  }, []);

  return (
    <div className={isMobile ? "mobile-site" : undefined}>
      <App />
      {isMobile && (
        <nav className="mobile-bottom-nav" aria-label="Tezkor menyu">
          <a href="#" aria-label="Bosh sahifa / Home / Главная">
            <span aria-hidden="true">⌂</span>
          </a>
          <a href="#categories" aria-label="Kategoriyalar / Categories / Категории">
            <span aria-hidden="true">▦</span>
          </a>
          <a href="#products" aria-label="Mahsulotlar / Products / Товары">
            <span aria-hidden="true">▤</span>
          </a>
          <a href="#contact" aria-label="Aloqa / Contact / Контакты">
            <span aria-hidden="true">☎</span>
          </a>
          <a href="#cart" aria-label="Savatcha / Cart / Корзина">
            <span aria-hidden="true">🛒</span>
          </a>
        </nav>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ResponsiveSite />
  </React.StrictMode>
);
