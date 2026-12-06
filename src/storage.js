export const STORAGE_KEYS = {
  products: "cs_products",
  cart: "cs_cart",
  users: "cs_users",
  currentUser: "cs_me",
  orders: "cs_orders",
  settings: "cs_settings",
  theme: "cs_theme",
};

export const DEFAULT_PRODUCTS = [
  {
    id: "d1",
    code: "CS-D1",
    name: "Avto shampun",
    cat: "care",
    emoji: "🧴",
    desc: "Avtomobil kuzovini yuvish uchun.",
    price: 0,
    oldPrice: 0,
    qty: 10,
    stock: true,
    img: "",
  },
  {
    id: "d2",
    code: "CS-D2",
    name: "Polirovka pastasi",
    cat: "care",
    emoji: "✨",
    desc: "Kuzov parvarishi uchun.",
    price: 0,
    oldPrice: 0,
    qty: 10,
    stock: true,
    img: "",
  },
  {
    id: "d3",
    code: "CS-D3",
    name: "Avto bo‘yoq",
    cat: "paint",
    emoji: "🎨",
    desc: "Avtomobil bo‘yash materiallari.",
    price: 0,
    oldPrice: 0,
    qty: 10,
    stock: true,
    img: "",
  },
  {
    id: "d4",
    code: "CS-D4",
    name: "Avto lak",
    cat: "paint",
    emoji: "🧪",
    desc: "Bo‘yoq uchun ustki qoplama.",
    price: 0,
    oldPrice: 0,
    qty: 10,
    stock: true,
    img: "",
  },
];

export function readStoredValue(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return {
      value: raw === null ? fallback : JSON.parse(raw),
      missing: raw === null,
      error: null,
    };
  } catch (error) {
    return {
      value: fallback,
      missing: true,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true, error: null };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

function randomToken() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function createProductId(products = []) {
  let id;
  do {
    id = `p-${randomToken()}`;
  } while (products.some((product) => product.id === id));
  return id;
}

export function createProductCode(products = []) {
  let code;
  const existing = new Set(
    products.map((product) => String(product.code || "").toLowerCase())
  );
  do {
    code = `CS-${randomToken().replace(/-/g, "").slice(0, 10).toUpperCase()}`;
  } while (existing.has(code.toLowerCase()));
  return code;
}

export function normalizeProducts(value) {
  if (!Array.isArray(value)) return DEFAULT_PRODUCTS;
  const ids = new Set();
  const codes = new Set();
  return value.map((item, index) => {
    const product = item && typeof item === "object" ? item : {};
    const id =
      typeof product.id === "string" && product.id && !ids.has(product.id)
        ? product.id
        : createProductId([...ids].map((existingId) => ({ id: existingId })));
    ids.add(id);

    const listedPrice = Math.max(0, Number(product.price) || 0);
    const sale = Math.max(0, Number(product.sale) || 0);
    const codeCandidate =
      String(product.code || `CS-${String(id).replace(/[^a-z0-9]/gi, "").slice(-8)}`)
        .trim()
        .toUpperCase();
    const code = codes.has(codeCandidate)
      ? createProductCode([...codes].map((existingCode) => ({ code: existingCode })))
      : codeCandidate || createProductCode();
    codes.add(code);

    return {
      id,
      code,
      name: String(product.name || `Mahsulot ${index + 1}`),
      cat: product.cat === "paint" ? "paint" : "care",
      emoji: String(product.emoji || "📦"),
      desc: String(product.desc || ""),
      price: sale > 0 && !product.oldPrice ? sale : listedPrice,
      oldPrice: Math.max(
        0,
        Number(product.oldPrice) || (sale > 0 ? listedPrice : 0)
      ),
      img: String(product.img || product.image || ""),
      stock: product.stock !== false,
      qty: Math.max(0, Number(product.qty ?? 10) || 0),
      ts: Number(product.ts) || Date.now(),
    };
  });
}

export function formatMoney(value) {
  const amount = Number(value) || 0;
  return amount > 0 ? `${amount.toLocaleString("ru-RU")} so‘m` : "";
}

export function isAvailable(product) {
  return product.stock !== false && Number(product.qty) > 0;
}

export async function hashPassword(password) {
  if (!globalThis.crypto?.subtle) {
    throw new Error(
      "Parolni himoyalab bo‘lmadi. Saytni localhost yoki HTTPS orqali oching."
    );
  }
  const data = new TextEncoder().encode(password);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
