// PRODUCTS

const products = [
  {
    id: 1,
    name: "Minimalist trench",
    category: "Kiyim",
    price: 489000,
    old: 560000,
    tag: "Bestseller",
    rating: "★★★★★",
    img: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Soft knit sweater",
    category: "Kiyim",
    price: 325000,
    old: 0,
    tag: "Yangi",
    rating: "★★★★★",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Classic shoulder bag",
    category: "Aksessuar",
    price: 395000,
    old: 450000,
    tag: "-12%",
    rating: "★★★★★",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Everyday sunglasses",
    category: "Aksessuar",
    price: 179000,
    old: 0,
    tag: "Yangi",
    rating: "★★★★☆",
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Daily skincare set",
    category: "Parvarish",
    price: 269000,
    old: 310000,
    tag: "Mashhur",
    rating: "★★★★★",
    img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Hydrating face cream",
    category: "Parvarish",
    price: 145000,
    old: 0,
    tag: "Yangi",
    rating: "★★★★★",
    img: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Ceramic vase",
    category: "Uy uchun",
    price: 215000,
    old: 0,
    tag: "Tanlov",
    rating: "★★★★☆",
    img: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Cozy home candle",
    category: "Uy uchun",
    price: 99000,
    old: 125000,
    tag: "-20%",
    rating: "★★★★★",
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80"
  }
];


// VARIABLES

let cart = [];
let activeFilter = "Barchasi";
let searchText = "";

const money = n =>
  new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";

const grid = document.getElementById("productGrid");


// SHOW PRODUCTS

function renderProducts() {

  const list = products.filter(p =>
    (activeFilter === "Barchasi" || p.category === activeFilter) &&
    p.name.toLowerCase().includes(searchText)
  );

  grid.innerHTML = list.length
    ? list.map(p => `
      <article class="product-card">

        <div class="product-image">

          <img src="${p.img}" alt="${p.name}" loading="lazy">

          <span class="tag">${p.tag}</span>

          <button
            class="wish"
            aria-label="Sevimlilarga qo‘shish"
            onclick="toggleWish(this)">
            ♡
          </button>

          <button
            class="quick-add"
            onclick="addToCart(${p.id})">
            + Savatga qo‘shish
          </button>

        </div>

        <div class="product-info">

          <div class="product-category">
            ${p.category}
          </div>

          <h3>${p.name}</h3>

          <div class="price-row">

            <span class="price">
              ${money(p.price)}
            </span>

            ${p.old
              ? `<span class="old-price">${money(p.old)}</span>`
              : ""
            }

            <span class="stars">${p.rating}</span>

          </div>

        </div>

      </article>
    `).join("")
    : '<div class="empty">Bu bo‘limda mahsulot topilmadi.</div>';
}


// FAVORITES

function toggleWish(btn) {

  btn.classList.toggle("liked");

  btn.textContent =
    btn.classList.contains("liked") ? "♥" : "♡";

  toast(
    btn.classList.contains("liked")
      ? "Sevimlilarga qo‘shildi"
      : "Sevimlilardan olib tashlandi"
  );
}


// ADD TO CART

function addToCart(id) {

  let item = cart.find(x => x.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({
      id: id,
      qty: 1
    });
  }

  renderCart();

  toast("Mahsulot savatga qo‘shildi");
}


// RENDER CART

function renderCart() {

  document.getElementById("cartCount").textContent =
    cart.reduce((s, x) => s + x.qty, 0);

  document.getElementById("cartItems").innerHTML =
    cart.length
      ? cart.map(x => {

          let p = products.find(y => y.id === x.id);

          return `
            <div class="cart-item">

              <img src="${p.img}" alt="${p.name}">

              <div>

                <h4>${p.name}</h4>

                <p>${money(p.price)}</p>

                <div class="qty">

                  <button onclick="changeQty(${p.id},-1)">
                    −
                  </button>

                  ${x.qty}

                  <button onclick="changeQty(${p.id},1)">
                    +
                  </button>

                </div>

              </div>

              <button
                class="remove"
                onclick="removeItem(${p.id})">
                O‘chirish
              </button>

            </div>
          `;

        }).join("")

      : '<div class="empty">Savatingiz hozircha bo‘sh 🌿</div>';

  document.getElementById("cartTotal").textContent =
    money(
      cart.reduce((s, x) =>
        s + products.find(p => p.id === x.id).price * x.qty,
        0
      )
    );
}


// CHANGE QUANTITY

function changeQty(id, d) {

  let x = cart.find(a => a.id === id);

  if (!x) return;

  x.qty += d;

  if (x.qty < 1) {
    cart = cart.filter(a => a.id !== id);
  }

  renderCart();
}


// REMOVE PRODUCT

function removeItem(id) {

  cart = cart.filter(x => x.id !== id);

  renderCart();

  toast("Mahsulot o‘chirildi");
}


// NOTIFICATION

function toast(msg) {

  let el = document.getElementById("toast");

  el.textContent = msg;

  el.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2300);
}


// CATEGORY FILTERS

document.getElementById("filters").addEventListener("click", e => {

  let b = e.target.closest("[data-filter]");

  if (!b) return;

  activeFilter = b.dataset.filter;

  document.querySelectorAll(".filter").forEach(x => {
    x.classList.toggle("active", x === b);
  });

  renderProducts();

});


// SEARCH

document.getElementById("search").addEventListener("input", e => {

  searchText = e.target.value.toLowerCase().trim();

  renderProducts();

});


// CATEGORY CARDS

document.querySelectorAll(".category").forEach(a => {

  a.addEventListener("click", () => {

    activeFilter = a.dataset.category;

    document.querySelectorAll(".filter").forEach(x => {
      x.classList.toggle(
        "active",
        x.dataset.filter === activeFilter
      );
    });

    renderProducts();

  });

});


// SHOPPING CART PANEL

const overlay = document.getElementById("cartOverlay");

document.getElementById("cartBtn").onclick = () => {
  overlay.classList.add("open");
};

document.getElementById("closeCart").onclick = () => {
  overlay.classList.remove("open");
};

overlay.addEventListener("click", e => {

  if (e.target === overlay) {
    overlay.classList.remove("open");
  }

});


// CHECKOUT MODAL

const modal = document.getElementById("checkoutModal");

document.getElementById("checkoutBtn").onclick = () => {

  if (!cart.length) {
    toast("Avval savatga mahsulot qo‘shing");
    return;
  }

  modal.classList.add("show");

};

document.getElementById("closeModal").onclick = () => {
  modal.classList.remove("show");
};

modal.addEventListener("click", e => {

  if (e.target === modal) {
    modal.classList.remove("show");
  }

});


// ORDER FORM

document.getElementById("checkoutForm").addEventListener("submit", e => {

  e.preventDefault();

  modal.classList.remove("show");

  overlay.classList.remove("open");

  cart = [];

  renderCart();

  e.target.reset();

  toast("Demo buyurtma qabul qilindi! Backend ulanmagan.");

});


// NEWSLETTER

document.getElementById("newsForm").addEventListener("submit", e => {

  e.preventDefault();

  e.target.reset();

  toast("Rahmat! Demo obuna muvaffaqiyatli.");

});


// MOBILE MENU

document.getElementById("menuBtn").onclick = () => {

  document.getElementById("navlinks").classList.toggle("open");

};

document.querySelectorAll(".navlinks a").forEach(a => {

  a.addEventListener("click", () => {

    document.getElementById("navlinks").classList.remove("open");

  });

});


// SCROLL ANIMATION

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(el => {
  observer.observe(el);
});


// START WEBSITE

renderProducts();
renderCart();