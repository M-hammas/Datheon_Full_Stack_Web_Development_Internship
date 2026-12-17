```css
/* =========================================
   WISHLIST PAGE
========================================= */

.wishlist-page {
  min-height: calc(100vh - 120px);
  padding: 55px 20px 80px;
  background: #f8fafc;
  color: #0f172a;
  transition:
    background 0.35s ease,
    color 0.35s ease;
}

.wishlist-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* =========================================
   HEADING
========================================= */

.wishlist-heading {
  margin-bottom: 30px;
}

.wishlist-eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  color: #2563eb;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.12em;
}

.wishlist-heading h1 {
  margin: 0;
  font-size: 32px;
  font-weight: 900;
  letter-spacing: -0.04em;
}

.wishlist-heading p {
  margin-top: 8px;
  color: #64748b;
  font-size: 14px;
}

/* =========================================
   WISHLIST LIST
========================================= */

.wishlist-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* =========================================
   PRODUCT CARD
========================================= */

.wishlist-card {
  display: flex;
  align-items: center;
  gap: 22px;

  padding: 20px;

  background: #ffffff;

  border: 1px solid #e5eaf1;
  border-radius: 18px;

  box-shadow:
    0 8px 25px rgba(15, 23, 42, 0.06);

  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    background 0.35s ease,
    border-color 0.35s ease;
}

.wishlist-card:hover {
  transform: translateY(-4px);

  box-shadow:
    0 18px 40px rgba(15, 23, 42, 0.12);
}

/* =========================================
   IMAGE
========================================= */

.wishlist-image-wrapper {
  width: 115px;
  height: 115px;

  flex: 0 0 115px;

  display: grid;
  place-items: center;

  background: #f8fafc;

  border-radius: 14px;

  overflow: hidden;

  transition:
    background 0.35s ease,
    transform 0.3s ease;
}

.wishlist-card:hover .wishlist-image-wrapper {
  transform: scale(1.03);
}

.wishlist-image {
  width: 100%;
  height: 100%;

  padding: 10px;

  object-fit: contain;

  transition: transform 0.35s ease;
}

.wishlist-card:hover .wishlist-image {
  transform: scale(1.08);
}

/* =========================================
   PRODUCT INFO
========================================= */

.wishlist-product-info {
  flex: 1;
  min-width: 0;
}

.wishlist-product-info h3 {
  margin: 0 0 12px;

  color: #0f172a;

  font-size: 16px;
  line-height: 1.45;
  font-weight: 800;

  transition: color 0.3s ease;
}

.wishlist-price {
  color: #2563eb;
  font-size: 22px;
  font-weight: 900;
}

/* =========================================
   BUTTONS
========================================= */

.wishlist-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.wishlist-cart-btn,
.wishlist-remove-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  min-height: 44px;

  padding: 0 17px;

  border: none;
  border-radius: 11px;

  font-size: 12px;
  font-weight: 800;

  cursor: pointer;

  transition:
    transform 0.2s ease,
    box-shadow 0.25s ease,
    background 0.25s ease;
}

.wishlist-cart-btn {
  background: linear-gradient(
    135deg,
    #2563eb,
    #4f46e5
  );

  color: #ffffff;

  box-shadow:
    0 7px 18px rgba(37, 99, 235, 0.22);
}

.wishlist-cart-btn:hover {
  transform: translateY(-3px);

  box-shadow:
    0 12px 25px rgba(37, 99, 235, 0.35);
}

.wishlist-cart-btn:active {
  transform: scale(0.96);
}

.wishlist-remove-btn {
  background: #fee2e2;
  color: #dc2626;
}

.wishlist-remove-btn:hover {
  background: #dc2626;
  color: #ffffff;

  transform: translateY(-3px);

  box-shadow:
    0 10px 20px rgba(220, 38, 38, 0.2);
}

.wishlist-remove-btn:active {
  transform: scale(0.96);
}

/* =========================================
   EMPTY WISHLIST
========================================= */

.wishlist-empty {
  min-height: 60vh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;
}

.wishlist-empty-icon {
  width: 90px;
  height: 90px;

  display: grid;
  place-items: center;

  margin-bottom: 22px;

  background: #ffffff;

  border-radius: 50%;

  font-size: 38px;

  box-shadow:
    0 15px 35px rgba(15, 23, 42, 0.1);

  animation: wishlistFloat 2.5s ease-in-out infinite;
}

.wishlist-empty h1 {
  margin: 0;

  font-size: 28px;
  font-weight: 900;
}

.wishlist-empty p {
  max-width: 420px;

  margin-top: 10px;

  color: #64748b;

  font-size: 14px;
  line-height: 1.6;
}

@keyframes wishlistFloat {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

/* =========================================
   DARK MODE
========================================= */

.dark .wishlist-page {
  background:
    radial-gradient(
      circle at top,
      #172554 0%,
      #0f172a 38%,
      #020617 100%
    );

  color: #f8fafc;
}

.dark .wishlist-heading h1 {
  color: #f8fafc;
}

.dark .wishlist-heading p {
  color: #94a3b8;
}

.dark .wishlist-card {
  background: rgba(15, 23, 42, 0.88);

  border-color: #263449;

  box-shadow:
    0 10px 30px rgba(0, 0, 0, 0.3);
}

.dark .wishlist-card:hover {
  background: rgba(23, 32, 51, 0.98);

  border-color: #334155;

  box-shadow:
    0 20px 45px rgba(0, 0, 0, 0.4);
}

.dark .wishlist-image-wrapper {
  background: #172033;
}

.dark .wishlist-product-info h3 {
  color: #f1f5f9;
}

.dark .wishlist-price {
  color: #60a5fa;
}

.dark .wishlist-remove-btn {
  background: rgba(127, 29, 29, 0.35);

  color: #fca5a5;
}

.dark .wishlist-remove-btn:hover {
  background: #dc2626;
  color: #ffffff;
}

.dark .wishlist-empty-icon {
  background: #172033;

  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.4);
}

.dark .wishlist-empty h1 {
  color: #f8fafc;
}

.dark .wishlist-empty p {
  color: #94a3b8;
}

/* =========================================
   TABLET
========================================= */

@media (max-width: 800px) {
  .wishlist-card {
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .wishlist-product-info {
    padding-top: 8px;
  }

  .wishlist-actions {
    width: 100%;
    margin-left: 137px;
  }
}

/* =========================================
   MOBILE
========================================= */

@media (max-width: 560px) {
  .wishlist-page {
    padding: 35px 14px 60px;
  }

  .wishlist-heading h1 {
    font-size: 25px;
  }

  .wishlist-card {
    display: grid;

    grid-template-columns: 90px 1fr;

    gap: 15px;

    padding: 15px;
  }

  .wishlist-image-wrapper {
    width: 90px;
    height: 90px;
  }

  .wishlist-product-info {
    padding-top: 3px;
  }

  .wishlist-product-info h3 {
    font-size: 13px;
  }

  .wishlist-price {
    font-size: 18px;
  }

  .wishlist-actions {
    grid-column: 1 / -1;

    width: 100%;

    margin-left: 0;

    display: grid;

    grid-template-columns: 1fr 1fr;
  }

  .wishlist-cart-btn,
  .wishlist-remove-btn {
    width: 100%;

    min-height: 42px;

    padding: 0 10px;

    font-size: 11px;
  }
}

@media (max-width: 380px) {
  .wishlist-actions {
    grid-template-columns: 1fr;
  }
}
```
