// Select elements
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const total = document.querySelector(".total");

// Calculate total price
function updateTotal() {
  let sum = 0;

  const products = document.querySelectorAll(".card-body");

  products.forEach((product) => {
    const priceText = product.querySelector(".unit-price").innerText;
    const price = parseInt(priceText);
    const quantity = parseInt(product.querySelector(".quantity").innerText);

    sum += price * quantity;
  });

  total.innerText = sum + " $";
}

// Increase quantity
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = btn.parentElement.querySelector(".quantity");
    quantity.innerText = parseInt(quantity.innerText) + 1;
    updateTotal();
  });
});

// Decrease quantity
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = btn.parentElement.querySelector(".quantity");
    if (parseInt(quantity.innerText) > 0) {
      quantity.innerText = parseInt(quantity.innerText) - 1;
      updateTotal();
    }
  });
});

// Delete product
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// Like product
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger");
  });
});
