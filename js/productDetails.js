const productId = localStorage.getItem("productId");

fetch(`https://fakestoreapi.com/products/${productId}`)
    .then(res => res.json())
    .then(item => {
        document.body.innerHTML += `
            <h2>${item.title}</h2>
            <img src="${item.image}" width="200">
            <p>${item.description}</p>
            <p>₹${item.price}</p>

            <button onclick="addToCart()">Add to Cart</button>
            <button onclick="buyNow()">Buy Now</button>
        `;
    });

function addToCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

function buyNow() {
    alert("Order placed successfully");
}
