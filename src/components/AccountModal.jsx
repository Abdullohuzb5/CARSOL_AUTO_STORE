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
  onPromote,
  supabaseEnabled,
}) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!open) return;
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

  const update = (key) => (event) =>
    setForm((previous) => ({ ...previous, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (mode === "register") onRegister(form);
    else onLogin(form);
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
          <div className="adm-it">
            <div className="th">👤</div>
            <div className="nm">
              {currentUser.name}
              <small>{currentUser.email}</small>
              <small>{currentUser.phone}</small>
              {currentUser.address && <small>{currentUser.address}</small>}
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
                      <button
                        className="btn ghost sm"
                        type="button"
                        onClick={() => onPromote(user.id)}
                      >
                        Admin qilish
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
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
          {mode === "register" && (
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
