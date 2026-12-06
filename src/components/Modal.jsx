import React from "react";

export default function Modal({
  id,
  open,
  title,
  wide = false,
  onClose,
  children,
}) {
  if (!open) return null;

  return (
    <div
      className="modal open"
      id={id}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`panel${wide ? " wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
      >
        <div className="mh">
          <h2 id={`${id}-title`}>{title}</h2>
          <button
            id={id === "accM" ? "accX" : undefined}
            type="button"
            aria-label="Yopish"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
