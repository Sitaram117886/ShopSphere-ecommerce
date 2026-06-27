const cart = JSON.parse(localStorage.getItem("cart")) || [];

const quantityMap = {};

cart.forEach(id => {
    quantityMap[id] = (quantityMap[id] || 0) + 1;
});
async function loadCart() {

    const cartContainer = document.getElementById("cart-items");

    let subtotal = 0;

    for (let id in quantityMap) {

        const response = await fetch(
            `https://dummyjson.com/products/${id}`
        );

        const product = await response.json();

        subtotal += product.price * quantityMap[id];

        cartContainer.innerHTML += `
            <div class="cart-item">

                <img src="${product.thumbnail}">

                <div class="cart-info">

                    <div class="cart-top">

                        <h3>${product.title}</h3>

                        <div class="quantity-controls">

                            <button onclick="decreaseQuantity(${id})">-</button>

                            <span>${quantityMap[id]}</span>

                            <button onclick="increaseQuantity(${id})">+</button>

                        </div>

                    </div>

                    <p>Price: ₹ ${product.price}</p>

                </div>

            </div>
        `;
    }

    const delivery = 50;
    const total = subtotal + delivery;

    document.getElementById("bill-summary").innerHTML = `
        <h2>Bill Summary</h2>

        <p>Subtotal: ₹ ${subtotal}</p>

        <p>Delivery: ₹ ${delivery}</p>

        <h3>Total: ₹ ${total}</h3>
    `;
}


loadCart();

function removeItem(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const index = cart.findIndex(item => item == id);

    if (index !== -1) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}

function increaseQuantity(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(id);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}


function decreaseQuantity(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const index = cart.findIndex(item => item == id);

    if (index !== -1) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}