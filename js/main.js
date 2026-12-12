"use strict";

/* =========================================
   AYLAX SHOP - MAIN JAVASCRIPT
========================================= */

console.log("AYLAX SHOP is running successfully!");

/* =========================================
   1. CONSTANTS & PRODUCT DATA
========================================= */

const ALLOWED_CATEGORIES = ["digital", "fashion", "home", "accessories"];

const CATEGORY_NAMES = {
  digital: "کالای دیجیتال",
  fashion: "پوشاک و مد",
  home: "خانه و آشپزخانه",
  accessories: "لوازم جانبی",
};

const PRODUCT_STORAGE_KEY = "aylax_custom_products";
const CART_STORAGE_KEY = "aylax_shopping_cart";
const WISHLIST_STORAGE_KEY = "aylax_wishlist";

const MAX_IMAGE_SIZE = 1.5 * 1024 * 1024;

const products = [
  // DIGITAL
  {
    id: 1,
    name: "گوشی هوشمند",
    category: "digital",
    price: 18500000,
    image: "./assets/images/products/smartphone.jpg",
    description: "گوشی هوشمند با طراحی مدرن و امکانات کاربردی.",
    date: "2026-12-01",
    isCustom: false,
  },
  {
    id: 2,
    name: "هدفون بی‌سیم",
    category: "digital",
    price: 2500000,
    image: "./assets/images/products/headphones.jpg",
    description: "هدفون بی‌سیم مناسب موسیقی و مکالمه.",
    date: "2026-12-02",
    isCustom: false,
  },
  {
    id: 3,
    name: "ساعت هوشمند",
    category: "digital",
    price: 3200000,
    image: "./assets/images/products/smartwatch.jpg",
    description: "ساعت هوشمند با طراحی زیبا و قابلیت‌های روزمره.",
    date: "2026-12-03",
    isCustom: false,
  },
  {
    id: 4,
    name: "دسته بازی",
    category: "digital",
    price: 1800000,
    image: "./assets/images/products/game-controller.jpg",
    description: "دسته بازی مناسب تجربه بهتر بازی‌های کامپیوتری.",
    date: "2026-12-04",
    isCustom: false,
  },

  // FASHION
  {
    id: 5,
    name: "سویشرت مردانه",
    category: "fashion",
    price: 1250000,
    image: "./assets/images/products/men-sweatshirt.jpg",
    description: "سویشرت راحت و مناسب استفاده روزمره.",
    date: "2026-12-05",
    isCustom: false,
  },
  {
    id: 6,
    name: "کفش اسپرت",
    category: "fashion",
    price: 2350000,
    image: "./assets/images/products/sport-shoes.jpg",
    description: "کفش اسپرت با طراحی ساده و کاربردی.",
    date: "2026-12-06",
    isCustom: false,
  },
  {
    id: 7,
    name: "تی‌شرت ساده",
    category: "fashion",
    price: 480000,
    image: "./assets/images/products/t-shirt.jpg",
    description: "تی‌شرت مناسب استایل روزمره.",
    date: "2026-12-07",
    isCustom: false,
  },
  {
    id: 8,
    name: "کیف دستی",
    category: "fashion",
    price: 1650000,
    image: "./assets/images/products/handbag.jpg",
    description: "کیف دستی با طراحی شیک و فضای مناسب.",
    date: "2026-12-08",
    isCustom: false,
  },

  // HOME
  {
    id: 9,
    name: "چراغ مطالعه",
    category: "home",
    price: 650000,
    image: "./assets/images/products/desk-lamp.jpg",
    description: "چراغ مطالعه مناسب میز کار و مطالعه.",
    date: "2026-12-09",
    isCustom: false,
  },
  {
    id: 10,
    name: "ماگ سرامیکی",
    category: "home",
    price: 280000,
    image: "./assets/images/products/ceramic-mug.jpg",
    description: "ماگ سرامیکی مناسب نوشیدنی‌های گرم.",
    date: "2026-12-10",
    isCustom: false,
  },
  {
    id: 11,
    name: "مخلوط‌کن",
    category: "home",
    price: 2150000,
    image: "./assets/images/products/blender.jpg",
    description: "مخلوط‌کن کاربردی برای آشپزخانه.",
    date: "2026-12-11",
    isCustom: false,
  },
  {
    id: 12,
    name: "ظرف نگهدارنده",
    category: "home",
    price: 390000,
    image: "./assets/images/products/storage-container.jpg",
    description: "ظرف مناسب نگهداری مواد غذایی.",
    date: "2026-12-12",
    isCustom: false,
  },

  // ACCESSORIES
  {
    id: 13,
    name: "کوله‌پشتی",
    category: "accessories",
    price: 1450000,
    image: "./assets/images/products/backpack.jpg",
    description: "کوله‌پشتی مناسب دانشگاه، کار و سفر.",
    date: "2026-12-13",
    isCustom: false,
  },
  {
    id: 14,
    name: "عینک آفتابی",
    category: "accessories",
    price: 890000,
    image: "./assets/images/products/sunglasses.jpg",
    description: "عینک آفتابی با طراحی مدرن.",
    date: "2026-12-14",
    isCustom: false,
  },
  {
    id: 15,
    name: "کیف پول",
    category: "accessories",
    price: 520000,
    image: "./assets/images/products/wallet.jpg",
    description: "کیف پول جمع‌وجور برای استفاده روزمره.",
    date: "2026-12-15",
    isCustom: false,
  },
  {
    id: 16,
    name: "عینک طبی",
    category: "accessories",
    price: 1100000,
    image: "./assets/images/products/eyeglasses.jpg",
    description: "فریم عینک با طراحی ساده و سبک.",
    date: "2026-12-16",
    isCustom: false,
  },
];

/* =========================================
   2. HTML ELEMENTS
========================================= */

const productList = document.getElementById("productList");
const newProductList = document.getElementById("newProductList");

const productSearch = document.getElementById("productSearch");
const categoryFilter = document.getElementById("categoryFilter");
const sortProducts = document.getElementById("sortProducts");
const productEmpty = document.getElementById("productEmpty");

const categoryCards = document.querySelectorAll(".category-card");

const headerSearch = document.getElementById("headerSearch");
const headerSearchInput = document.getElementById("headerSearchInput");

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");

const wishlistButton = document.getElementById("wishlistButton");
const wishlistCount = document.getElementById("wishlistCount");

const addProductForm = document.getElementById("addProductForm");
const newProductName = document.getElementById("newProductName");
const newProductPrice = document.getElementById("newProductPrice");
const newProductCategory = document.getElementById("newProductCategory");
const newProductDescription = document.getElementById("newProductDescription");
const newProductImage = document.getElementById("newProductImage");
const newProductPreview = document.getElementById("newProductPreview");
const addProductMessage = document.getElementById("addProductMessage");

/* =========================================
   3. GENERAL HELPERS
========================================= */

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

function formatNumber(number) {
  return new Intl.NumberFormat("fa-IR").format(number);
}

function safeParseStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch (error) {
    console.error("Storage loading error:", error);
    return fallback;
  }
}

function showCartMessage(message) {
  let notification = document.getElementById("cartNotification");

  if (!notification) {
    notification = document.createElement("div");
    notification.id = "cartNotification";
    notification.className = "cart-notification";
    notification.setAttribute("role", "status");
    notification.setAttribute("aria-live", "polite");
    document.body.appendChild(notification);
  }

  notification.textContent = message;
  notification.classList.add("show");

  clearTimeout(notification.hideTimer);

  notification.hideTimer = setTimeout(function () {
    notification.classList.remove("show");
  }, 2500);
}

function showProductMessage(message, type = "success") {
  if (!addProductMessage) return;

  addProductMessage.textContent = message;
  addProductMessage.className =
    type === "error" ? "message-error" : "message-success";
}

/* =========================================
   4. IMAGE FALLBACK
========================================= */

const fallbackSVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
    <rect width="600" height="450" fill="#111c32"/>
    <rect x="215" y="130" width="170" height="135" rx="18" fill="#1e3150"/>
    <circle cx="270" cy="175" r="20" fill="#60a5fa"/>
    <path d="M225 245l65-65 45 45 30-30 20 50z" fill="#2563eb"/>
    <text x="300" y="325" font-size="25" text-anchor="middle" fill="#dbeafe" font-family="Arial">AYLAX SHOP</text>
    <text x="300" y="360" font-size="17" text-anchor="middle" fill="#94a3b8" font-family="Arial">Product Image</text>
</svg>`;

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(fallbackSVG);

function applyImageFallback(image) {
  if (!image) return;

  image.addEventListener("error", function () {
    if (image.dataset.fallbackApplied === "true") return;

    image.dataset.fallbackApplied = "true";
    image.src = FALLBACK_IMAGE;
    image.alt = "تصویر جایگزین محصول AYLAX";
  });
}

document.querySelectorAll("img").forEach(applyImageFallback);

/* =========================================
   5. PRODUCT STORAGE
========================================= */

function loadSavedProducts() {
  const savedProducts = safeParseStorage(PRODUCT_STORAGE_KEY, []);

  if (!Array.isArray(savedProducts)) return;

  savedProducts.forEach(function (product) {
    if (!product || typeof product !== "object") return;

    const id = Number(product.id);
    const price = Number(product.price);

    const validProduct =
      Number.isFinite(id) &&
      id > 0 &&
      typeof product.name === "string" &&
      product.name.trim().length > 0 &&
      ALLOWED_CATEGORIES.includes(product.category) &&
      Number.isFinite(price) &&
      price > 0 &&
      typeof product.image === "string";

    if (!validProduct) return;

    const alreadyExists = products.some(function (item) {
      return item.id === id;
    });

    if (alreadyExists) return;

    products.push({
      id,
      name: product.name.trim(),
      category: product.category,
      price,
      image: product.image || FALLBACK_IMAGE,
      description: String(product.description || ""),
      date: product.date || new Date().toISOString(),
      isCustom: true,
    });
  });
}

loadSavedProducts();

function saveProducts() {
  try {
    const customProducts = products.filter(function (product) {
      return product.isCustom === true || product.id > 16;
    });

    localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(customProducts));

    return true;
  } catch (error) {
    console.error("Products saving error:", error);

    showProductMessage(
      "ذخیره محصول انجام نشد. ممکن است فضای ذخیره‌سازی مرورگر کافی نباشد.",
      "error",
    );

    return false;
  }
}

/* =========================================
   6. WISHLIST DATA
========================================= */

function loadWishlist() {
  const savedWishlist = safeParseStorage(WISHLIST_STORAGE_KEY, []);

  if (!Array.isArray(savedWishlist)) return [];

  return [
    ...new Set(
      savedWishlist.map(Number).filter(function (id) {
        return products.some(function (product) {
          return product.id === id;
        });
      }),
    ),
  ];
}

let wishlist = loadWishlist();

function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  } catch (error) {
    console.error("Wishlist saving error:", error);
    showCartMessage("ذخیره علاقه‌مندی‌ها انجام نشد.");
  }
}

function isFavorite(productId) {
  return wishlist.includes(Number(productId));
}

function updateWishlistCount() {
  if (wishlistCount) {
    wishlistCount.textContent = formatNumber(wishlist.length);
  }
}

/* =========================================
   7. CART DATA
========================================= */

function loadCart() {
  const savedCart = safeParseStorage(CART_STORAGE_KEY, []);

  if (!Array.isArray(savedCart)) return [];

  return savedCart
    .filter(function (item) {
      return (
        item &&
        products.some(function (product) {
          return product.id === Number(item.id);
        }) &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0
      );
    })
    .map(function (item) {
      return {
        id: Number(item.id),
        quantity: Number(item.quantity),
      };
    });
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Cart saving error:", error);
    showCartMessage("ذخیره سبد خرید انجام نشد.");
  }
}

function getCartQuantity() {
  return cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);
}

function getCartTotal() {
  return cart.reduce(function (total, item) {
    const product = products.find(function (product) {
      return product.id === item.id;
    });

    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function updateCartCount() {
  if (cartCount) {
    cartCount.textContent = formatNumber(getCartQuantity());
  }
}

/* =========================================
   8. CART PANEL
========================================= */

const cartOverlay = document.createElement("div");
cartOverlay.className = "cart-overlay";
cartOverlay.hidden = true;

const cartPanel = document.createElement("aside");
cartPanel.className = "cart-panel";
cartPanel.id = "cartPanel";
cartPanel.setAttribute("aria-label", "سبد خرید");
cartPanel.setAttribute("aria-hidden", "true");
cartPanel.hidden = true;

cartPanel.innerHTML = `
    <div class="cart-header">
        <h2>سبد خرید من</h2>
        <button type="button" class="cart-close" id="cartClose" aria-label="بستن سبد خرید">×</button>
    </div>

    <div class="cart-items" id="cartItems"></div>

    <div class="cart-empty" id="cartEmpty" hidden>
        <span>🛒</span>
        <h3>سبد خرید شما خالی است</h3>
        <p>محصولات موردنظر خود را به سبد خرید اضافه کنید.</p>
    </div>

    <div class="cart-footer">
        <div class="cart-total">
            <span>مبلغ کل:</span>
            <strong id="cartTotal">۰ تومان</strong>
        </div>
        <button type="button" class="cart-checkout" id="cartCheckout">
            ادامه فرایند خرید
        </button>
    </div>
`;

document.body.append(cartOverlay, cartPanel);

const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotal = document.getElementById("cartTotal");
const cartClose = document.getElementById("cartClose");
const cartCheckout = document.getElementById("cartCheckout");

/* =========================================
   9. WISHLIST PANEL
========================================= */

const wishlistOverlay = document.createElement("div");
wishlistOverlay.className = "wishlist-overlay";
wishlistOverlay.hidden = true;

const wishlistPanel = document.createElement("aside");
wishlistPanel.className = "wishlist-panel";
wishlistPanel.id = "wishlistPanel";
wishlistPanel.setAttribute("aria-label", "علاقه‌مندی‌ها");
wishlistPanel.setAttribute("aria-hidden", "true");
wishlistPanel.hidden = true;

wishlistPanel.innerHTML = `
    <div class="wishlist-header">
        <h2>علاقه‌مندی‌های من ♥</h2>
        <button type="button" class="wishlist-close" id="wishlistClose" aria-label="بستن علاقه‌مندی‌ها">×</button>
    </div>

    <div class="wishlist-items" id="wishlistItems"></div>

    <div class="wishlist-empty" id="wishlistEmpty" hidden>
        <span>♡</span>
        <h3>لیست علاقه‌مندی‌ها خالی است</h3>
        <p>با انتخاب قلب کنار محصولات، آن‌ها را اینجا ذخیره کن.</p>
    </div>
`;

document.body.append(wishlistOverlay, wishlistPanel);

const wishlistItems = document.getElementById("wishlistItems");
const wishlistEmpty = document.getElementById("wishlistEmpty");
const wishlistClose = document.getElementById("wishlistClose");

/* =========================================
   10. CART FUNCTIONS
========================================= */

function addToCart(productId) {
  const product = products.find(function (item) {
    return item.id === Number(productId);
  });

  if (!product) return;

  const existingItem = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1,
    });
  }

  saveCart();
  updateCartCount();
  renderCart();

  showCartMessage(product.name + " به سبد خرید اضافه شد.");
}

function changeCartQuantity(productId, change) {
  const item = cart.find(function (item) {
    return item.id === Number(productId);
  });

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(function (item) {
    return item.id !== Number(productId);
  });

  saveCart();
  updateCartCount();
  renderCart();
}

/* =========================================
   11. RENDER CART
========================================= */

function renderCart() {
  cartItems.innerHTML = "";

  const isEmpty = cart.length === 0;

  cartEmpty.hidden = !isEmpty;
  cartItems.hidden = isEmpty;
  cartCheckout.disabled = isEmpty;

  cart.forEach(function (item) {
    const product = products.find(function (product) {
      return product.id === item.id;
    });

    if (!product) return;

    const itemElement = document.createElement("div");
    itemElement.className = "cart-item";

    const image = document.createElement("img");
    image.src = product.image || FALLBACK_IMAGE;
    image.alt = product.name;
    image.loading = "lazy";
    applyImageFallback(image);

    const details = document.createElement("div");
    details.className = "cart-item-details";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(product.price);

    const quantityControls = document.createElement("div");
    quantityControls.className = "cart-quantity";

    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.dataset.action = "decrease";
    decrease.dataset.id = product.id;
    decrease.setAttribute("aria-label", "کاهش تعداد");

    const quantity = document.createElement("span");
    quantity.textContent = formatNumber(item.quantity);

    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.dataset.action = "increase";
    increase.dataset.id = product.id;
    increase.setAttribute("aria-label", "افزایش تعداد");

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "حذف";
    remove.className = "cart-remove";
    remove.dataset.action = "remove";
    remove.dataset.id = product.id;

    quantityControls.append(decrease, quantity, increase);
    details.append(name, price, quantityControls);
    itemElement.append(image, details, remove);
    cartItems.appendChild(itemElement);
  });

  cartTotal.textContent = formatPrice(getCartTotal());
}

/* =========================================
   12. PANEL CONTROLS
========================================= */

function openCart() {
  closeWishlist();
  renderCart();

  cartPanel.hidden = false;
  cartOverlay.hidden = false;
  cartPanel.setAttribute("aria-hidden", "false");

  document.body.classList.add("cart-open");
  cartClose.focus();
}

function closeCart() {
  cartPanel.hidden = true;
  cartOverlay.hidden = true;
  cartPanel.setAttribute("aria-hidden", "true");

  document.body.classList.remove("cart-open");
}

function openWishlist() {
  closeCart();
  renderWishlist();

  wishlistPanel.hidden = false;
  wishlistOverlay.hidden = false;
  wishlistPanel.setAttribute("aria-hidden", "false");

  document.body.classList.add("wishlist-open");
  wishlistClose.focus();
}

function closeWishlist() {
  wishlistPanel.hidden = true;
  wishlistOverlay.hidden = true;
  wishlistPanel.setAttribute("aria-hidden", "true");

  document.body.classList.remove("wishlist-open");
}

if (cartButton) {
  cartButton.addEventListener("click", openCart);
}

if (wishlistButton) {
  wishlistButton.addEventListener("click", openWishlist);
}

cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

wishlistClose.addEventListener("click", closeWishlist);
wishlistOverlay.addEventListener("click", closeWishlist);

cartItems.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const productId = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "increase") {
    changeCartQuantity(productId, 1);
  } else if (action === "decrease") {
    changeCartQuantity(productId, -1);
  } else if (action === "remove") {
    removeFromCart(productId);
  }
});

/* =========================================
   13. WISHLIST FUNCTIONS
========================================= */

function toggleWishlist(productId) {
  productId = Number(productId);

  const product = products.find(function (item) {
    return item.id === productId;
  });

  if (!product) return;

  if (isFavorite(productId)) {
    wishlist = wishlist.filter(function (id) {
      return id !== productId;
    });

    showCartMessage(product.name + " از علاقه‌مندی‌ها حذف شد.");
  } else {
    wishlist.push(productId);
    showCartMessage(product.name + " به علاقه‌مندی‌ها اضافه شد.");
  }

  saveWishlist();
  updateWishlistCount();
  updateProductDisplay();
  renderNewProducts();
  renderWishlist();
}

function renderWishlist() {
  wishlistItems.innerHTML = "";

  const favoriteProducts = wishlist
    .map(function (id) {
      return products.find(function (product) {
        return product.id === id;
      });
    })
    .filter(Boolean);

  const isEmpty = favoriteProducts.length === 0;

  wishlistEmpty.hidden = !isEmpty;
  wishlistItems.hidden = isEmpty;

  favoriteProducts.forEach(function (product) {
    const item = document.createElement("div");
    item.className = "wishlist-item";

    const image = document.createElement("img");
    image.src = product.image || FALLBACK_IMAGE;
    image.alt = product.name;
    image.loading = "lazy";
    applyImageFallback(image);

    const details = document.createElement("div");
    details.className = "wishlist-item-details";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(product.price);

    const actions = document.createElement("div");
    actions.className = "wishlist-item-actions";

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "wishlist-add-cart";
    addButton.textContent = "افزودن به سبد خرید";

    addButton.addEventListener("click", function () {
      addToCart(product.id);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "wishlist-remove";
    removeButton.textContent = "حذف";

    removeButton.addEventListener("click", function () {
      toggleWishlist(product.id);
    });

    actions.append(addButton, removeButton);
    details.append(name, price, actions);
    item.append(image, details);

    wishlistItems.appendChild(item);
  });
}

/* =========================================
   14. PRODUCT CARD
========================================= */

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.productId = product.id;
  card.dataset.category = product.category;

  const imageContainer = document.createElement("div");
  imageContainer.className = "product-image";

  const image = document.createElement("img");
  image.src = product.image || FALLBACK_IMAGE;
  image.alt = product.name;
  image.loading = "lazy";
  image.decoding = "async";
  applyImageFallback(image);

  imageContainer.appendChild(image);

  const info = document.createElement("div");
  info.className = "product-info";

  const category = document.createElement("span");
  category.className = "product-category";
  category.textContent = CATEGORY_NAMES[product.category] || "محصول";

  const title = document.createElement("h3");
  title.textContent = product.name;

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent =
    product.description || "برای اطلاعات بیشتر با فروشگاه تماس بگیرید.";

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);

  const actions = document.createElement("div");
  actions.className = "product-actions";

  // تنها یک دکمه علاقه‌مندی، خارج از تصویر
  const favoriteButton = document.createElement("button");
  favoriteButton.type = "button";
  favoriteButton.className = "favorite-button";

  function updateFavoriteButton() {
    const favorite = isFavorite(product.id);

    favoriteButton.textContent = favorite ? "♥" : "♡";
    favoriteButton.classList.toggle("active", favorite);

    favoriteButton.setAttribute(
      "aria-label",
      favorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها",
    );

    favoriteButton.setAttribute("aria-pressed", String(favorite));
  }

  updateFavoriteButton();

  favoriteButton.addEventListener("click", function () {
    toggleWishlist(product.id);
  });

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "add-to-cart";
  addButton.dataset.id = product.id;
  addButton.innerHTML = '<span aria-hidden="true">🛒</span> افزودن به سبد خرید';

  addButton.addEventListener("click", function () {
    addToCart(product.id);
  });

  actions.append(favoriteButton, addButton);
  info.append(category, title, description, price, actions);
  card.append(imageContainer, info);

  return card;
}

/* =========================================
   15. RENDER PRODUCTS
========================================= */

function renderProducts(productArray, container) {
  if (!container) return;

  container.innerHTML = "";

  productArray.forEach(function (product) {
    container.appendChild(createProductCard(product));
  });
}

/* =========================================
   16. SEARCH, FILTER & SORT
========================================= */

function getFilteredProducts() {
  let filteredProducts = [...products];

  const searchText = productSearch
    ? productSearch.value.trim().toLocaleLowerCase("fa")
    : "";

  if (searchText) {
    filteredProducts = filteredProducts.filter(function (product) {
      const searchableText = [
        product.name,
        product.description,
        CATEGORY_NAMES[product.category],
      ]
        .join(" ")
        .toLocaleLowerCase("fa");

      return searchableText.includes(searchText);
    });
  }

  const selectedCategory = categoryFilter ? categoryFilter.value : "all";

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(function (product) {
      return product.category === selectedCategory;
    });
  }

  const selectedSort = sortProducts ? sortProducts.value : "default";

  if (selectedSort === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (selectedSort === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (selectedSort === "newest") {
    filteredProducts.sort(function (a, b) {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }

  return filteredProducts;
}

function updateProductDisplay() {
  const filteredProducts = getFilteredProducts();

  renderProducts(filteredProducts, productList);

  if (productEmpty) {
    productEmpty.hidden = filteredProducts.length !== 0;
  }
}

/* =========================================
   17. CATEGORY EVENTS
========================================= */

categoryCards.forEach(function (card) {
  card.addEventListener("click", function () {
    const selectedCategory = card.dataset.category;

    if (!ALLOWED_CATEGORIES.includes(selectedCategory)) return;

    if (categoryFilter) {
      categoryFilter.value = selectedCategory;
    }

    if (productSearch) {
      productSearch.value = "";
    }

    if (headerSearchInput) {
      headerSearchInput.value = "";
    }

    updateProductDisplay();
  });
});

/* =========================================
   18. SEARCH EVENTS
========================================= */

if (productSearch) {
  productSearch.addEventListener("input", function () {
    if (headerSearchInput) {
      headerSearchInput.value = productSearch.value;
    }

    updateProductDisplay();
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", updateProductDisplay);
}

if (sortProducts) {
  sortProducts.addEventListener("change", updateProductDisplay);
}

if (headerSearch) {
  headerSearch.addEventListener("submit", function (event) {
    event.preventDefault();

    const searchText = headerSearchInput ? headerSearchInput.value.trim() : "";

    if (productSearch) {
      productSearch.value = searchText;
    }

    if (categoryFilter) {
      categoryFilter.value = "all";
    }

    updateProductDisplay();

    const productsSection = document.getElementById("products");

    if (productsSection) {
      productsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
}

if (headerSearchInput) {
  headerSearchInput.addEventListener("input", function () {
    if (productSearch) {
      productSearch.value = headerSearchInput.value;
    }

    updateProductDisplay();
  });
}

/* =========================================
   19. NEW ARRIVALS
========================================= */

function renderNewProducts() {
  const newestProducts = [...products]
    .sort(function (a, b) {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, 4);

  renderProducts(newestProducts, newProductList);
}

/* =========================================
   20. ADD PRODUCT IMAGE PREVIEW
========================================= */

let previewImageURL = null;

if (newProductImage) {
  newProductImage.addEventListener("change", function () {
    const file = newProductImage.files[0];

    if (!file) {
      if (newProductPreview) {
        newProductPreview.hidden = true;
      }
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      newProductImage.value = "";

      showProductMessage("فرمت تصویر باید JPG، PNG یا WEBP باشد.", "error");

      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      newProductImage.value = "";

      showProductMessage("حجم تصویر نباید بیشتر از ۱.۵ مگابایت باشد.", "error");

      return;
    }

    if (previewImageURL) {
      URL.revokeObjectURL(previewImageURL);
    }

    previewImageURL = URL.createObjectURL(file);

    if (newProductPreview) {
      newProductPreview.src = previewImageURL;
      newProductPreview.hidden = false;
    }

    showProductMessage("تصویر با موفقیت انتخاب شد.", "success");
  });
}

/* =========================================
   21. ADD NEW PRODUCT
========================================= */

if (addProductForm) {
  addProductForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = newProductName.value.trim();
    const price = Number(newProductPrice.value);
    const category = newProductCategory.value;
    const description = newProductDescription.value.trim();
    const imageFile = newProductImage.files[0];

    if (
      !name ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !ALLOWED_CATEGORIES.includes(category)
    ) {
      showProductMessage(
        "نام، قیمت معتبر و دسته‌بندی محصول را وارد کنید.",
        "error",
      );
      return;
    }

    if (imageFile) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedTypes.includes(imageFile.type)) {
        showProductMessage("فرمت تصویر معتبر نیست.", "error");
        return;
      }

      if (imageFile.size > MAX_IMAGE_SIZE) {
        showProductMessage(
          "حجم تصویر نباید بیشتر از ۱.۵ مگابایت باشد.",
          "error",
        );
        return;
      }
    }

    function finishAddingProduct(imageSource) {
      const newProduct = {
        id: Date.now(),
        name,
        category,
        price,
        image: imageSource || FALLBACK_IMAGE,
        description,
        date: new Date().toISOString(),
        isCustom: true,
      };

      products.push(newProduct);

      const saved = saveProducts();

      if (!saved) {
        products.pop();
        return;
      }

      updateProductDisplay();
      renderNewProducts();
      renderWishlist();

      addProductForm.reset();

      if (newProductPreview) {
        newProductPreview.removeAttribute("src");
        newProductPreview.hidden = true;
      }

      if (previewImageURL) {
        URL.revokeObjectURL(previewImageURL);
        previewImageURL = null;
      }

      showProductMessage("محصول جدید با موفقیت اضافه شد.", "success");

      const productsSection = document.getElementById("products");

      if (productsSection) {
        productsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }

    // تصویر اختیاری است؛ در صورت نبود تصویر از تصویر جایگزین استفاده می‌شود.
    if (!imageFile) {
      finishAddingProduct(FALLBACK_IMAGE);
      return;
    }

    const reader = new FileReader();

    reader.onload = function () {
      finishAddingProduct(reader.result);
    };

    reader.onerror = function () {
      showProductMessage("خواندن تصویر با خطا مواجه شد.", "error");
    };

    reader.readAsDataURL(imageFile);
  });
}

/* =========================================
   22. CHECKOUT
========================================= */

cartCheckout.addEventListener("click", function () {
  if (cart.length === 0) return;

  showCartMessage(
    "سبد خرید آماده ثبت سفارش است؛ درگاه پرداخت هنوز متصل نشده است.",
  );
});

/* =========================================
   23. MOBILE MENU
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navbar.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "بستن منو" : "باز کردن منو");
  });

  navbar.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navbar.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "باز کردن منو");
    });
  });
}

/* =========================================
   24. NEWSLETTER
========================================= */

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    showCartMessage("فرم خبرنامه آماده اتصال به سرویس ایمیل است.");

    newsletterForm.reset();
  });
}

/* =========================================
   25. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    if (!cartPanel.hidden) {
      closeCart();
    }

    if (!wishlistPanel.hidden) {
      closeWishlist();
    }

    if (navbar && navbar.classList.contains("active")) {
      navbar.classList.remove("active");

      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
      }
    }
  }
});

/* =========================================
   26. INITIALIZE SHOP
========================================= */

updateProductDisplay();
renderNewProducts();

updateCartCount();
renderCart();

updateWishlistCount();
renderWishlist();

console.log("AYLAX SHOP initialized successfully!");
/* =================================
   22. AUTH MODAL
================================= */

const loginButton = document.getElementById("loginButton");

const authOverlay = document.getElementById("authOverlay");
const authModal = document.getElementById("authModal");
const authClose = document.getElementById("authClose");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authIndicator = document.getElementById("authIndicator");

function openAuthModal() {
  if (!authOverlay) return;

  authOverlay.classList.add("active");
  document.body.style.overflow = "hidden";

  showAuthForm("login");
}

function closeAuthModal() {
  if (!authOverlay) return;

  authOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

function showAuthForm(type) {
  if (!loginForm || !registerForm) return;

  const isRegister = type === "register";

  loginForm.classList.toggle("active", !isRegister);
  registerForm.classList.toggle("active", isRegister);

  loginTab.classList.toggle("active", !isRegister);
  registerTab.classList.toggle("active", isRegister);

  authIndicator.classList.toggle("register", isRegister);

  document.getElementById("loginMessage").textContent = "";
  document.getElementById("registerMessage").textContent = "";
}

// Open modal

if (loginButton) {
  loginButton.addEventListener("click", function (event) {
    event.preventDefault();
    openAuthModal();
  });
}

// Close modal

if (authClose) {
  authClose.addEventListener("click", closeAuthModal);
}

// Close by clicking outside

if (authOverlay) {
  authOverlay.addEventListener("click", function (event) {
    if (event.target === authOverlay) {
      closeAuthModal();
    }
  });
}

// Close with Escape

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeAuthModal();
  }
});

// Switch forms

if (loginTab) {
  loginTab.addEventListener("click", function () {
    showAuthForm("login");
  });
}

if (registerTab) {
  registerTab.addEventListener("click", function () {
    showAuthForm("register");
  });
}

// Register form - frontend validation

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;

    const message = document.getElementById("registerMessage");

    if (!name || !email || !phone || !password) {
      message.textContent = "تمام فیلدها را تکمیل کنید.";
      return;
    }

    message.textContent =
      "فرم معتبر است؛ برای ایجاد حساب، اتصال به سرور لازم است.";
  });
}

// Login form - frontend validation

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const identity = document.getElementById("loginIdentity").value.trim();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    if (!identity || !password) {
      message.textContent = "ایمیل یا موبایل و رمز عبور را وارد کنید.";
      return;
    }

    message.textContent =
      "اطلاعات وارد شد؛ برای ورود واقعی، اتصال به سرور لازم است.";
  });
}

console.log("AYLAX AUTH MODAL initialized successfully!");
