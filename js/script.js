async function getProducts() {

    const response = await fetch(
        "https://dummyjson.com/products?limit=194"
    );

    const data = await response.json();

    displayProducts(data.products);
}


function displayProducts(products) {

    const container = document.getElementById("products-container");

    products.forEach((product) => {

        container.innerHTML += `
            <div class="product-card"
                onclick="openProduct(${product.id})">

                <img src="${product.thumbnail}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p>₹ ${product.price}</p>

            </div>
        `;
    });
}


getProducts();
function openProduct(id) {

    window.location.href = `product.html?id=${id}`;

}