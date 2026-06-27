const params = new URLSearchParams(window.location.search);

const productId = params.get("id");


async function getProduct() {

    const response = await fetch(
        `https://dummyjson.com/products/${productId}`
    );

    const product = await response.json();

    displayProduct(product);
}


function displayProduct(product) {

    const container = document.getElementById("product-details");

    container.innerHTML = `
        <img src="${product.thumbnail}" width="300">

        <h1>${product.title}</h1>

        <p>${product.description}</p>

        <h2>₹ ${product.price}</h2>

        <p>Rating: ${product.rating}</p>

        <button class="action-btn" onclick="addToCart()">
            🛒 Add to Cart
        </button>
    `;
}
function addToCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(productId);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
}

getProduct();