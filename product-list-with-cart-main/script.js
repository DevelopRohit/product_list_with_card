let itam_card = document.querySelector(".cards");
let order = document.querySelector(".order_item");
let totalAmountEl = document.querySelector(".total_ammount");

let cart = {};

async function data() {
  itam_card.innerHTML = "";
  let url = await fetch("data.json");
  let response = await url.json();

  response.forEach((item, index) => {
    itam_card.innerHTML += `
      <div class="card" data-index="${index}">
        <img src="${item.image.desktop}" alt="${item.name}" class="food_item">
        <button class="card_btn">
          <img src="/product-list-with-cart-main/assets/images/icon-add-to-cart.svg" alt="add to cart" class="shop_btn">
          <span class="add_item">Add to Cart</span>
        </button>
        <div class="items">
          <p>${item.category}</p>
          <h4>${item.name}</h4>
          <div class="amount">$${item.price.toFixed(2)}</div>
        </div>
      </div>
    `;
  });

  let addbtns = document.querySelectorAll(".card_btn");
  addbtns.forEach((btn, ind) => {
    btn.addEventListener("click", () => {
      let item = response[ind];
      if (!cart[item.name]) {
        cart[item.name] = { ...item, quantity: 1 };

      } else {
        cart[item.name].quantity++;
      }
      updateCartDisplay()
    })
  });

}


function updateCartDisplay() {
  order.innerHTML = "";
  let total = 0;

  for (const key in cart) {
    let item = cart[key]
    let itemTotal = item.price * item.quantity;
    total = itemTotal;

    let div = document.createElement("div");
    div.innerHTML = `
         <h5 class="order_name">${item.name}</h5>
       <div class="quan_price">
         <div class="ammount_order">
           <p class="quantity">${item.quantity}x</p>
           <span class="price_parpis">@${item.price.toFixed(2)}</span>
           <span class="totalpic_price">$${itemTotal.toFixed(2)}</span>
         </div>
         <div class="cancel_btn" data-key="${key}">x</div>
       </div>
       <hr>
  `;

    order.appendChild(div);
    div.querySelector(".cancel_btn").addEventListener("click", (e) => {
      delete cart[e.target.dataset.key];
      updateCartDisplay()
    })
    totalAmountEl.innerText = `${total.toFixed(2)}`;

  }

  let order_comfirm = document.querySelector(".order_comfirm");
  order_comfirm.addEventListener("click", () => {
    let popup_container = document.querySelector(".popup_container");
    popup_container.style.display = "block"
    order.innerHTML = "";
    popup_container.addEventListener("click",()=>{
      popup_container.style.display = "none"
    })
    updateCartDisplay()
  })
}


data();
