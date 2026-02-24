const category = localStorage.getItem("category");
const container = document.getElementById("products");

let apiURL = "";

if (category === "electronics") {
    apiURL = "https://fakestoreapi.com/products/category/electronics";
} else {
    apiURL = "https://fakestoreapi.com/products";
}

fetch(apiURL)
    .then(res => res.json())
    .then(data => {
        data.forEach(item => {
            const div = document.createElement("div");
            div.innerHTML = `
                <img src="${item.image}" width="150">
                <h3>${item.title}</h3>
                <p>₹${item.price}</p>
                <button onclick="viewProduct(${item.id})">View</button>
            `;
            container.appendChild(div);
        });
    });

function viewProduct(id) {
    localStorage.setItem("productId", id);
    window.location.href = "productDetails.html";
}
