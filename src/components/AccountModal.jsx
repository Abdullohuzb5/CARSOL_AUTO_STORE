import React, { useEffect, useState } from "react";
import Modal from "./Modal.jsx";

const emptyForm = {
  name: "",
  email: "",
  identity: "",
  phone: "",
  password: "",
};

export default function AccountModal({
  open,
  onClose,
  currentUser,
  users,
  onLogin,
  onRegister,
  onSignOut,
  onChangePassword,
  onPromote,
  onRankChange,
  supabaseEnabled,
  settings,
  orders = [],
}) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(emptyForm);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setForm(
      currentUser
        ? {
            ...emptyForm,
            name: currentUser.name,
            email: currentUser.email || "",
            phone: currentUser.phone,
          }
        : emptyForm
    );
    setMode("login");
  }, [open, currentUser]);

  if (!open) return null;

  const rankPlans = [
    {
      id: "standard",
      name: "Standard",
      price: "Bepul",
      icon: "👤",
      benefits: ["Do‘kon narxlari", "Standart buyurtma", "Onlayn katalog"],
    },
    {
      id: "premium",
      name: "Premium",
      price: "50 000 so‘m",
      icon: "💎",
      benefits: [
        "5% doimiy chegirma",
        "Alohida aksiya va sovg‘alar",
        "Navbatdan ustunlik",
        "Premium mahsulotlar",
      ],
    },
    {
      id: "vip",
      name: "VIP",
      price: "125 000 so‘m",
      icon: "👑",
      benefits: [
        "12% doimiy chegirma",
        "VIP aksiyalar va sovg‘alar",
        "Birinchi navbat va shaxsiy maslahat",
        "Bepul yetkazib berish",
        "VIP faqat maxsus mahsulotlar",
      ],
    },
  ];
  const waPhone = String(settings?.wa || settings?.phone || "").replace(/\D/g, "");
  const phoneDigits = String(currentUser?.phone || "").replace(/\D/g, "");
  const accountOrders = currentUser
    ? orders.filter((order) => {
        const orderPhone = String(order.phone || "").replace(/\D/g, "");
        const samePhone = phoneDigits && orderPhone && orderPhone === phoneDigits;
        const sameName =
          !samePhone &&
          String(order.name || "").trim().toLowerCase() ===
            String(currentUser.name || "").trim().toLowerCase();
        return samePhone || sameName;
      })
    : [];
  const recentOrders = [...accountOrders]
    .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0))
    .slice(0, 3);
  const activeOrders = accountOrders.filter(
    (order) =>
      !["Yetkazildi", "Bekor qilindi"].includes(order.status || "Yangi")
  ).length;
  const initials = String(currentUser?.name || "Mijoz")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const membershipLink = (rank) => {
    const text = encodeURIComponent(
      `Assalomu alaykum! CARSOL AUTO ${rank.name} a’zoligiga obuna bo‘lishni xohlayman. Hozirgi darajam: ${(
        currentUser?.rank || "standard"
      ).toUpperCase()}`
    );
    return waPhone
      ? `https://wa.me/${waPhone}?text=${text}`
      : `https://wa.me/?text=${text}`;
  };

  const update = (key) => (event) =>
    setForm((previous) => ({ ...previous, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (mode === "register") onRegister(form);
    else onLogin(form);
  };
  const submitPassword = async (event) => {
    event.preventDefault();
    setPasswordError("");
    if (newPassword !== confirmPassword) {
      setPasswordError("Yangi parollar mos kelmadi.");
      return;
    }

    setPasswordSaving(true);
    try {
      const changed = await onChangePassword(newPassword);
      if (changed) {
        setNewPassword("");
        setConfirmPassword("");
      }
    } finally {
      setPasswordSaving(false);
    }
  };

  return (
    <Modal id="accM" open={open} title="👤 Shaxsiy kabinet" onClose={onClose}>
      <p id="accHi" style={{ color: "var(--muted)", fontSize: 13 }}>
        {currentUser
          ? `Xush kelibsiz, ${currentUser.name}!${
              currentUser.role === "admin" ? " Siz adminsiz." : ""
            }`
          : "Hisobingizga kiring yoki yangi hisob yarating."}
      </p>

      {currentUser ? (
        <div className="f">
          <section className="account-hero">
            <div className="account-avatar" aria-hidden="true">
              <span>{initials}</span>
            </div>
            <div className="account-identity">
              <small>{currentUser.role === "admin" ? "Administrator" : "CARSOL Mijoz"} • Faol hisob</small>
              <h3>{currentUser.name}</h3>
              <div className="account-contact-line">
                {currentUser.email && <span>{currentUser.email}</span>}
                {currentUser.phone && <span>{currentUser.phone}</span>}
              </div>
            </div>
            <b className={`member-rank rank-${currentUser.rank || "standard"}`}>
              {(currentUser.rank || "standard").toUpperCase()}
            </b>
          </section>

          <div className="account-stats">
            <article>
              <span>Buyurtmalar</span>
              <strong>{accountOrders.length}</strong>
            </article>
            <article>
              <span>Jarayondagi</span>
              <strong>{activeOrders}</strong>
            </article>
            <article>
              <span>A’zolik</span>
              <strong>{(currentUser.rank || "standard").toUpperCase()}</strong>
            </article>
          </div>

          {recentOrders.length > 0 && (
            <section className="account-orders">
              <div className="account-section-heading">
                <div>
                  <small>OXIRGI HARAKATLAR</small>
                  <h3>Buyurtmalar</h3>
                </div>
                <span>{accountOrders.length} ta</span>
              </div>
              <div className="account-order-list">
                {recentOrders.map((order) => (
                  <div className="account-order-row" key={order.id || order.no}>
                    <div className="account-order-icon">C</div>
                    <div className="account-order-info">
                      <strong>{order.no}</strong>
                      <small>{order.items?.length || 0} dona mahsulot</small>
                    </div>
                    <b>{order.status || "Yangi"}</b>
                  </div>
                ))}
              </div>
            </section>
          )}
          <div className="membership-section">
            <div className="membership-heading">
              <div>
                <small>A’ZOLIK DARAJALARI</small>
                <h3>CARSOL Premium Club</h3>
              </div>
              <span className="membership-live">Mavjud</span>
            </div>
            <div className="rank-plans">
              {rankPlans.map((plan) => {
                const active = (currentUser.rank || "standard") === plan.id;
                return (
                  <div
                    className={`rank-plan rank-${plan.id}${active ? " active" : ""}`}
                    key={plan.id}
                  >
                    <div className="rank-plan-title">
                      <span>{plan.icon}</span>
                      <div>
                        <strong>{plan.name}</strong>
                        <small>{plan.price}</small>
                      </div>
                    </div>
                    <ul>
                      {plan.benefits.map((benefit) => (
                        <li key={benefit}>✓ {benefit}</li>
                      ))}
                    </ul>
                    {plan.id === "standard" ? (
                      <b className="rank-plan-status">
                        {active ? "Joriy daraja" : "Asosiy daraja"}
                      </b>
                    ) : (
                      <a
                        className="btn rank-plan-button"
                        href={membershipLink(plan)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {active ? "Joriy daraja" : `${plan.name}ga o‘tish`}
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          {currentUser.role === "admin" && (
            <div id="adminTools">
              <hr />
              <h3 style={{ margin: "14px 0 8px" }}>⚙️ Admin hisoblari</h3>
              <p style={{ color: "var(--muted)", fontSize: 12, marginBottom: 8 }}>
                {supabaseEnabled
                  ? "Admin huquqlari umumiy bazada himoyalanadi."
                  : "Demo rejimida admin huquqi faqat shu brauzerda saqlanadi."}
              </p>
              <div id="adminList">
                {users.map((user) => (
                  <div className="adm-it" key={user.id}>
                    <div className="nm">
                      {user.name}
                      <small>
                        {user.email} · {user.role === "admin" ? "Admin" : "Mijoz"}
                      </small>
                    </div>
                    {user.role === "admin" ? (
                      <b>ADMIN</b>
                    ) : (
                      <div className="account-user-actions">
                        <select
                          className={`rank-select rank-${user.rank || "standard"}`}
                          aria-label={`${user.name} darajasi`}
                          value={user.rank || "standard"}
                          onChange={(event) =>
                            onRankChange(user.id, event.target.value)
                          }
                        >
                          <option value="standard">Standard</option>
                          <option value="premium">Premium</option>
                          <option value="vip">VIP</option>
                        </select>
                        <button
                          className="btn ghost sm"
                          type="button"
                          onClick={() => onPromote(user.id)}
                        >
                          Admin qilish
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {supabaseEnabled && (
            <form className="f" onSubmit={submitPassword}>
              <h3>Parolni almashtirish</h3>
              <label htmlFor="new-password">Yangi parol (kamida 6 belgi)</label>
              <input
                id="new-password"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
              />
              <label htmlFor="confirm-new-password">Yangi parolni takrorlang</label>
              <input
                id="confirm-new-password"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
              {passwordError && (
                <p role="alert" style={{ color: "#e67e6e", fontSize: 12 }}>
                  {passwordError}
                </p>
              )}
              <button className="btn" type="submit" disabled={passwordSaving}>
                {passwordSaving ? "Saqlanmoqda..." : "Parolni saqlash"}
              </button>
            </form>
          )}
          <button
            id="aOut"
            className="btn ghost"
            type="button"
            onClick={onSignOut}
          >
            Chiqish
          </button>
        </div>
      ) : (
        <form className="f" onSubmit={submit}>
          {mode === "register" && !supabaseEnabled && (
            <>
              <input
                autoComplete="name"
                placeholder="Ism familiya"
                required
                value={form.name}
                onChange={update("name")}
              />
              <input
                autoComplete="tel"
                type="tel"
                placeholder="Telefon raqami"
                required
                value={form.phone}
                onChange={update("phone")}
              />
            </>
          )}
          {supabaseEnabled && (
            <input
              autoComplete="email"
              type="email"
              placeholder="Email manzilingiz"
              required
              value={form.email}
              onChange={update("email")}
            />
          )}
          {!supabaseEnabled && mode === "login" && (
            <>
              <input
                autoComplete="username"
                type="text"
                placeholder="Ism"
                required
                value={form.name}
                onChange={update("name")}
              />
              <input
                autoComplete="tel"
                type="tel"
                placeholder="Telefon raqami"
                required
                value={form.phone}
                onChange={update("phone")}
              />
            </>
          )}
          <input
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            type="password"
            placeholder="Parol (kamida 6 belgi)"
            minLength={6}
            required
            value={form.password}
            onChange={update("password")}
          />
          <button id="aSave" className="btn" type="submit">
            {mode === "login" ? "Kirish" : "Ro‘yxatdan o‘tish"}
          </button>
          <button
            id="aMode"
            className="btn ghost"
            type="button"
            onClick={() =>
              setMode((previous) =>
                previous === "login" ? "register" : "login"
              )
            }
          >
            {mode === "login" ? "Yangi hisob yaratish" : "Hisobim bor — kirish"}
          </button>
        </form>
      )}
    </Modal>
  );
}
