// ============================================================
// Home.jsx - Circular Navigation Menu Component
// Click any nav item → it fades to 15% opacity (hidden state).
// Click again → it restores back to full visibility (toggle).
// ============================================================

import React, { useState, useRef, useEffect, useCallback } from "react";
import "../assets/style/style.css";

// ── Navigation Items Data ──────────────────────────────────
// 8 items, evenly spaced at 45° intervals around the circle
const NAV_ITEMS = [
  { id: 1, label: "Dashboard", icon: "🏠", angle: 0,   color: "#00e5ff" },
  { id: 2, label: "Requests",  icon: "📋", angle: 45,  color: "#00b0ff" },
  { id: 3, label: "Profile",   icon: "👤", angle: 90,  color: "#448aff" },
  { id: 4, label: "Utilities", icon: "⚙️", angle: 135, color: "#7c4dff" },
  { id: 5, label: "Store",     icon: "🛒", angle: 180, color: "#00bcd4" },
  { id: 6, label: "Support",   icon: "🎧", angle: 225, color: "#0097a7" },
  { id: 7, label: "Learning",  icon: "📚", angle: 270, color: "#006064" },
  { id: 8, label: "Activity",  icon: "📊", angle: 315, color: "#00acc1" },
];

// ── NavItem Component ──────────────────────────────────────
function NavItem({ item, radius, isHovered, onHover, onLeave, onTouch }) {
  const rad = (item.angle - 90) * (Math.PI / 180);
  const x   = Math.cos(rad) * radius;
  const y   = Math.sin(rad) * radius;

  return (
    <div
      className={`nav-item ${isHovered ? "nav-item--hovered" : ""}`}
      style={{
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))
                    scale(${isHovered ? 1.12 : 1})`,
        "--item-color": item.color,
      }}
      onMouseEnter={() => onHover(item.id)}
      onMouseLeave={onLeave}
      onTouchStart={() => onTouch(item.id)}
      onTouchEnd={onLeave}
      role="button"
      aria-label={item.label}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onHover(item.id)}
    >
      <span className="nav-item__icon" aria-hidden="true">{item.icon}</span>
      <span className="nav-item__label">{item.label}</span>
    </div>
  );
}

// ── Home Component ─────────────────────────────────────────
function Home() {
  const [hoveredId, setHoveredId]     = useState(null);
  const [menuHovered, setMenuHovered] = useState(false);

  // ── Dynamic Radius (ResizeObserver) ────────────────────
  const [radius, setRadius] = useState(200);
  const ringRef = useRef(null);

  const updateRadius = useCallback(() => {
    if (ringRef.current) {
      const ringWidth = ringRef.current.offsetWidth;
      /*
        Radius = 38% of ring width.
        Item centers land at 38% from ring center.
        Item half-size is ~(item_size/2) which is ~6-9% of ring_size,
        so the item's outer edge sits at ~44-47% — comfortably inside 50%.
        The .menu-wrapper padding (55% of item-size) then gives those
        outer edges room so Dashboard (top) and Store (bottom) never clip.
      */
      setRadius(ringWidth * 0.38);
    }
  }, []);

  useEffect(() => {
    updateRadius();
    const observer = new ResizeObserver(updateRadius);
    if (ringRef.current) observer.observe(ringRef.current);
    return () => observer.disconnect();
  }, [updateRadius]);

  const activeItem = NAV_ITEMS.find((i) => i.id === hoveredId);

  return (
    <div className="page">

      {/* ── Page Header ── */}
      <header className="page__header">
        <h1 className="page__title">Circular Navigation</h1>
      </header>

      {/* ── Circular Menu ── */}
      <main className="menu-wrapper">
        <div
          ref={ringRef}
          className={`menu-ring ${menuHovered ? "menu-ring--rotating" : ""}`}
          onMouseEnter={() => setMenuHovered(true)}
          onMouseLeave={() => { setMenuHovered(false); setHoveredId(null); }}
        >
          {/* Inner decorative glow */}
          <div className="menu-ring__glow" aria-hidden="true" />

          {/* ── 8 Nav Items ── */}
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              radius={radius}
              isHovered={hoveredId === item.id}
              onHover={setHoveredId}
              onLeave={() => setHoveredId(null)}
              onTouch={setHoveredId}
            />
          ))}

          {/* ── Center Profile ── */}
          <div className="profile-center" aria-label="User profile">
            {/* Pulse ring */}
            <div className="profile-center__ring" aria-hidden="true" />

            {/* Avatar image */}
            <div className="profile-center__avatar">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4"
                alt="User avatar"
                className="profile-center__img"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextElementSibling.style.display = "flex";
                }}
              />
              {/* Emoji fallback */}
              <div className="profile-center__fallback" style={{ display: "none" }}>
                👤
              </div>
            </div>

            <p className="profile-center__name">John Doe</p>
            <p className="profile-center__role">Admin</p>
          </div>
        </div>
      </main>

      {/* ── Floating Badge ── */}
      <div className={`active-badge ${activeItem ? "active-badge--visible" : ""}`}>
        {activeItem ? (
          <>
            <span className="active-badge__icon">{activeItem.icon}</span>
            <span className="active-badge__label">{activeItem.label}</span>
          </>
        ) : (
          <span style={{ opacity: 0 }}>placeholder</span>
        )}
      </div>

    </div>
  );
}

export default Home;
