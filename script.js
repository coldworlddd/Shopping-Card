let totalPrice = document.querySelector(".total");
let products = document.querySelectorAll(".card");

//Function update the total
function updateTotal() {
  let total = 0;
  products.forEach((product) => {
    let quantity = parseInt(product.querySelector(".quantity").innerText);
    let price = parseInt(product.querySelector(".unit-price").innerText);
    total += quantity * price;
  });
  totalPrice.innerText = total + " $";
}

products.forEach((product) => {
  let plusBtn = product.querySelector(".fa-plus-circle");
  let minusBtn = product.querySelector(".fa-minus-circle");
  let quantityDisplay = product.querySelector(".quantity");
  let trashBtn = product.querySelector(".fa-trash-alt");
  let heartBtn = product.querySelector(".fa-heart");

  // Increase quantity
  plusBtn.addEventListener("click", () => {
    quantityDisplay.innerText = parseInt(quantityDisplay.innerText) + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener("click", () => {
    let current = parseInt(quantityDisplay.innerText);
    if (current > 0) {
      quantityDisplay.innerText = current - 1;
      updateTotal();
    }
  });

  // Delete product
  trashBtn.addEventListener("click", () => {
    product.remove(); // remove from DOM
    updateTotal(); // recalc total
  });

  // Like item (toggle red heart)
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("liked");
    if (heartBtn.classList.contains("liked")) {
      heartBtn.style.color = "red";
    } else {
      heartBtn.style.color = "black";
    }
  });
});
