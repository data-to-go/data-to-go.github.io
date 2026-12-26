import React, { useRef, useState } from 'react';

// Add new products here.
const PRODUCTS = [
  { href: '#keyshred', name: 'KeyShred', desc: 'Encrypts personal data for AI use' },
];

/** Opens on mouse hover, click, tap or keyboard. `onNavigate` runs when a product is chosen. */
const ProductsMenu: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
  const hovering = useRef(false);
  const button = useRef<HTMLButtonElement>(null);

  const hover = (inside: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    hovering.current = inside;
    setOpen(inside);
  };

  return (
    <div
      className={`nav-menu${open ? ' open' : ''}`}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => {
        if (!hovering.current && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        className="nav-menu-button"
        aria-expanded={open}
        aria-controls="products-menu"
        // Hover has already opened the menu, so a mouse click must not close it again.
        onClick={() => setOpen(hovering.current || !open)}
      >
        Products
        <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div className="nav-menu-panel" id="products-menu">
        <ul>
          {PRODUCTS.map((p) => (
            <li key={p.href}>
              <a href={p.href} onClick={() => { setOpen(false); onNavigate(); }}>
                <span className="nav-menu-name">{p.name}</span>
                <span className="nav-menu-desc">{p.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductsMenu;
