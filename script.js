let cartCount = 0;
let totalPrice = 0;

function addToCart(price) {
    cartCount++;
    totalPrice += price;

    document.getElementById('cart-count').innerText = cartCount;
    document.getElementById('total-items').innerText = cartCount;
    document.getElementById('total-price').innerText = totalPrice;
}

function checkout() {
    if(cartCount === 0) {
        alert("Your cart is empty!");
    } else {
        alert(`You have purchased ${cartCount} item(s) for $${totalPrice}`);
        // Reset cart
        cartCount = 0;
        totalPrice = 0;
        document.getElementById('cart-count').innerText = cartCount;
        document.getElementById('total-items').innerText = cartCount;
        document.getElementById('total-price').innerText = totalPrice;
    }
}
