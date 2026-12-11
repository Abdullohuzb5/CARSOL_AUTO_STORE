import { supabase } from "./supabaseClient.js";

function requireSupabase() {
  if (!supabase) throw new Error("Supabase sozlanmagan.");
  return supabase;
}

function throwOnError(error) {
  if (error) throw error;
}

export async function fetchProducts() {
  const { data, error } = await requireSupabase()
    .from("products")
    .select("*")
    .order("updated_at", { ascending: false });
  throwOnError(error);
  return (data || []).map((product) => ({
    id: product.id,
    code: product.code,
    name: product.name,
    cat: product.cat,
    emoji: product.emoji,
    desc: product.description,
    price: Number(product.price),
    oldPrice: Number(product.old_price),
    qty: product.qty,
    stock: product.stock,
    img: product.image,
    ts: new Date(product.updated_at).getTime(),
  }));
}

export async function saveProducts(products) {
  const rows = products.map((product) => ({
    id: product.id,
    code: product.code,
    name: product.name,
    cat: product.cat,
    emoji: product.emoji,
    description: product.desc,
    price: product.price,
    old_price: product.oldPrice,
    qty: product.qty,
    stock: product.stock,
    image: product.img,
    updated_at: new Date(product.ts || Date.now()).toISOString(),
  }));
  const { error } = await requireSupabase().from("products").upsert(rows);
  throwOnError(error);
}

export async function removeProduct(id) {
  const { error } = await requireSupabase().from("products").delete().eq("id", id);
  throwOnError(error);
}

export async function fetchSettings() {
  const { data, error } = await requireSupabase()
    .from("store_settings")
    .select("*")
    .eq("id", "main")
    .maybeSingle();
  throwOnError(error);
  if (!data) return {};
  const { id, updated_at, ...settings } = data;
  return settings;
}

export async function saveSettings(settings) {
  const { error } = await requireSupabase()
    .from("store_settings")
    .upsert({ id: "main", ...settings, updated_at: new Date().toISOString() });
  throwOnError(error);
}

function fromOrder(order) {
  return {
    id: order.id,
    no: order.order_number,
    items: order.items,
    total: Number(order.total),
    name: order.customer_name,
    phone: order.phone,
    address: order.address,
    status: order.status,
    ts: new Date(order.created_at).getTime(),
  };
}

function toOrder(order) {
  return {
    id: order.id,
    order_number: order.no,
    items: order.items,
    total: order.total,
    customer_name: order.name,
    phone: order.phone,
    address: order.address,
    status: order.status,
    created_at: new Date(order.ts).toISOString(),
  };
}

export async function fetchOrders() {
  const { data, error } = await requireSupabase()
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  throwOnError(error);
  return (data || []).map(fromOrder);
}

export async function insertOrder(order) {
  const { error } = await requireSupabase().from("orders").insert(toOrder(order));
  throwOnError(error);
}

export async function updateOrder(id, changes) {
  const { error } = await requireSupabase()
    .from("orders")
    .update(changes.status ? { status: changes.status } : {})
    .eq("id", id);
  throwOnError(error);
}

export async function removeOrder(id) {
  const { error } = await requireSupabase().from("orders").delete().eq("id", id);
  throwOnError(error);
}

export async function fetchProfile(id) {
  const { data, error } = await requireSupabase()
    .from("profiles")
    .select("id, name, email, phone, address, role, member_rank, is_primary")
    .eq("id", id)
    .single();
  throwOnError(error);
  return data ? normalizeProfile(data) : data;
}

export async function fetchProfiles() {
  const { data, error } = await requireSupabase()
    .from("profiles")
    .select("id, name, email, phone, address, role, member_rank, is_primary")
    .order("created_at", { ascending: true });
  throwOnError(error);
  return (data || []).map(normalizeProfile);
}

function normalizeProfile(profile) {
  return {
    ...profile,
    rank: ["premium", "vip"].includes(profile.member_rank)
      ? profile.member_rank
      : "standard",
  };
}

export async function updateProfileRole(id, role) {
  const { error } = await requireSupabase()
    .from("profiles")
    .update({ role })
    .eq("id", id);
  throwOnError(error);
}

export async function updateProfileRank(id, rank) {
  if (!["standard", "premium", "vip"].includes(rank)) {
    throw new Error("Noto‘g‘ri mijoz darajasi.");
  }
  const { error } = await requireSupabase()
    .from("profiles")
    .update({ member_rank: rank })
    .eq("id", id);
  throwOnError(error);
}
