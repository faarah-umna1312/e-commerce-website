const container = document.getElementById("products-container");

fetch("https://fakestoreapi.com/products/category/women's clothing")
.then(response => response.json())
.then(products => {

    let html = "";

    products.forEach(product => {

        html += `

        <div class="product-card">

            <img
                class="product-image"
                src="${product.image}"
                alt="${product.title}"
            >

            <div class="content">

                <p class="price">
                    $${product.price}
                </p>

                <h3>
                    ${product.title}
                </h3>

                <p class="desc">
                    ${product.description.slice(0,80)}...
                </p>

                <button class="add-to-cart-btn">
                    Order Now
                </button>

            </div>

        </div>

        `;

    });

    container.innerHTML = html;

})
.catch(() => {

    container.innerHTML = `
        <h2 style="text-align:center;">
            Failed to load products.
        </h2>
    `;

});