"use client"

/**
 * Covers the page while a modal overlay is open; `pointer-lock-shield` in
 * `utilities.css` shows it. Without preventDefault, the mousedown WebKit
 * synthesizes after the opening tap lands here and blurs the menu.
 */
const PointerLockShield = () => (
  <div
    data-pointer-lock-shield
    aria-hidden
    className="hidden"
    onMouseDown={(e) => e.preventDefault()}
  />
)

export default PointerLockShield
