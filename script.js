// Product Image Gallery Interactivity
const mainImage = document.getElementById("mainProductImage");
const thumbnails = document.querySelectorAll(".gallery__thumbnails .thumbnail");
const lightbox = document.querySelector(".lightbox");
const lightboxMainImage = document.querySelector(".lightbox__main-image img");
const lightboxThumbnails = document.querySelectorAll(
  ".lightbox__thumbnails .thumbnail"
);
const lightboxClose = document.querySelector(".lightbox__close");

const productImages = [
  "images/image-product-1.jpg",
  "images/image-product-2.jpg",
  "images/image-product-3.jpg",
  "images/image-product-4.jpg",
];

let currentImageIndex = 0;

function setMainImage(index) {
  mainImage.src = productImages[index];
  thumbnails.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === index);
  });
  // Sync lightbox if open
  if (lightbox && !lightbox.hasAttribute("hidden")) {
    setLightboxImage(index);
  }
  currentImageIndex = index;
}

function setLightboxImage(index) {
  if (!lightboxMainImage) return;
  lightboxMainImage.src = productImages[index];
  lightboxThumbnails.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === index);
  });
}

thumbnails.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    setMainImage(i);
  });
});

// Lightbox open (desktop only)
mainImage.addEventListener("click", () => {
  if (window.innerWidth > 900 && lightbox) {
    lightbox.removeAttribute("hidden");
    setLightboxImage(currentImageIndex);
  }
});

// Lightbox thumbnail click
lightboxThumbnails.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    setLightboxImage(i);
    setMainImage(i);
  });
});

// Lightbox close
if (lightboxClose) {
  lightboxClose.addEventListener("click", () => {
    lightbox.setAttribute("hidden", "");
  });
}

// Lightbox next/prev
const lightboxPrev = document.querySelector(".lightbox__prev");
const lightboxNext = document.querySelector(".lightbox__next");
if (lightboxPrev && lightboxNext) {
  lightboxPrev.addEventListener("click", () => {
    let idx =
      (currentImageIndex - 1 + productImages.length) % productImages.length;
    setLightboxImage(idx);
    setMainImage(idx);
  });
  lightboxNext.addEventListener("click", () => {
    let idx = (currentImageIndex + 1) % productImages.length;
    setLightboxImage(idx);
    setMainImage(idx);
  });
}

// Cart Functionality
const cartMinus = document.querySelector(".cart__minus");
const cartPlus = document.querySelector(".cart__plus");
const cartAmount = document.querySelector(".cart__amount");
const cartAdd = document.querySelector(".cart__add");
const cartModal = document.querySelector(".cart-modal");
const cartModalContent = document.querySelector(".cart-modal__content");
const cartModalCheckout = document.querySelector(".cart-modal__checkout");
const cartButton = document.querySelector(".navbar__cart");
const cartCount = document.querySelector(".cart__count");

let quantity = 0;
let cartItems = 0;

function updateQuantityDisplay() {
  cartAmount.textContent = quantity;
}

cartMinus.addEventListener("click", () => {
  if (quantity > 0) quantity--;
  updateQuantityDisplay();
});

cartPlus.addEventListener("click", () => {
  quantity++;
  updateQuantityDisplay();
});

function updateCartModal() {
  cartModalContent.innerHTML = "";
  if (cartItems === 0) {
    cartModalContent.innerHTML =
      '<p class="cart-modal__empty">Your cart is empty.</p>';
    cartModalCheckout.hidden = true;
    cartCount.hidden = true;
  } else {
    const price = 125;
    const total = price * cartItems;
    cartModalContent.innerHTML = `
      <div class="cart-modal__item">
        <img src="images/image-product-1-thumbnail.jpg" alt="Product thumbnail" style="width:50px; border-radius:8px; margin-right:1rem;">
        <div style="flex:1;">
          <p style="margin:0; color:var(--dark-grayish-blue);">Fall Limited Edition Sneakers</p>
          <p style="margin:0; color:var(--dark-grayish-blue);">
            $125.00 x ${cartItems} <b style="color:var(--very-dark-blue);">$${total.toFixed(
      2
    )}</b>
          </p>
        </div>
        <button class="cart-modal__delete" aria-label="Remove from cart" style="background:none; border:none; cursor:pointer;">
          <img src="images/icon-delete.svg" alt="Delete">
        </button>
      </div>
    `;
    cartModalCheckout.hidden = false;
    cartCount.textContent = cartItems;
    cartCount.hidden = false;
    // Delete button
    cartModalContent
      .querySelector(".cart-modal__delete")
      .addEventListener("click", () => {
        cartItems = 0;
        updateCartModal();
      });
  }
}

cartAdd.addEventListener("click", () => {
  if (quantity > 0) {
    cartItems = quantity;
    updateCartModal();
    quantity = 0;
    updateQuantityDisplay();
  }
});

cartButton.addEventListener("click", () => {
  if (cartModal.hasAttribute("hidden")) {
    updateCartModal();
    cartModal.removeAttribute("hidden");
  } else {
    cartModal.setAttribute("hidden", "");
  }
});

document.addEventListener("click", (e) => {
  // Hide cart modal if clicking outside
  if (!cartModal.contains(e.target) && !cartButton.contains(e.target)) {
    cartModal.setAttribute("hidden", "");
  }
});

// Mobile Menu Functionality
const navbarMenu = document.querySelector(".navbar__menu");
let mobileNavOverlay;

function createMobileNav() {
  if (document.querySelector(".mobile-nav-overlay")) return;
  mobileNavOverlay = document.createElement("div");
  mobileNavOverlay.className = "mobile-nav-overlay";
  mobileNavOverlay.innerHTML = `
    <nav class="mobile-nav" aria-label="Mobile Navigation">
      <button class="mobile-nav__close" aria-label="Close menu">
        <img src="images/icon-close.svg" alt="Close">
      </button>
      <ul>
        <li><a href="#">Collections</a></li>
        <li><a href="#">Men</a></li>
        <li><a href="#">Women</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  `;
  document.body.appendChild(mobileNavOverlay);
  setTimeout(() => mobileNavOverlay.classList.add("open"), 10);
  // Close on overlay click or close button
  mobileNavOverlay.addEventListener("click", (e) => {
    if (e.target === mobileNavOverlay) closeMobileNav();
  });
  mobileNavOverlay
    .querySelector(".mobile-nav__close")
    .addEventListener("click", closeMobileNav);
}

function closeMobileNav() {
  if (!mobileNavOverlay) return;
  mobileNavOverlay.classList.remove("open");
  setTimeout(() => {
    if (mobileNavOverlay) {
      mobileNavOverlay.remove();
      mobileNavOverlay = null;
    }
  }, 200);
}

navbarMenu.addEventListener("click", createMobileNav);

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  if (lightbox && !lightbox.hasAttribute("hidden")) {
    if (e.key === "Escape") {
      lightbox.setAttribute("hidden", "");
    } else if (e.key === "ArrowLeft") {
      let idx =
        (currentImageIndex - 1 + productImages.length) % productImages.length;
      setLightboxImage(idx);
      setMainImage(idx);
    } else if (e.key === "ArrowRight") {
      let idx = (currentImageIndex + 1) % productImages.length;
      setLightboxImage(idx);
      setMainImage(idx);
    }
  }
});

// Initialize
setMainImage(0);
updateQuantityDisplay();
updateCartModal();
