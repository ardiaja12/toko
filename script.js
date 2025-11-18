 let cartCount = 0;

function addToCart(namaProduk) {
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
  alert(`✅ ${namaProduk} telah ditambahkan ke keranjang!`);
}

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    const namaProduk = button.parentElement.querySelector('h4')?.innerText || "Produk";
    button.addEventListener('click', () => addToCart(namaProduk));
  });
});