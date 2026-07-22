const container = document.getElementById("products-container");

const categories = [
    "tops",
    "womens-dresses",
    "mens-shirts"
];

async function loadKidsProducts() {

    let allProducts = [];

    try {

        for (let category of categories) {

            const response = await fetch(`https://dummyjson.com/products/category/${category}`);
            const data = await response.json();

            allProducts = [...allProducts, ...data.products];

        }

        let html = "";

        allProducts.forEach(product => {

            html += `

            <div class="product-card">

                <img
                    class="product-image"
                    src="${product.thumbnail}"
                    alt="${product.title}"
                >

                <div class="content">

                    <p class="price">$${product.price}</p>

                    <h3>${product.title}</h3>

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

    }

    catch(error){

        container.innerHTML = `
            <h2 style="text-align:center">
                Failed to load products.
            </h2>
        `;

    }

}

loadKidsProducts();