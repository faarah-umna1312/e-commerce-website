const products = [ 
    { id: 1, name: "Essence Mascara Lash Princess", price: 9.99, description: "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.", image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp" }, 
    { id: 2, name: "Eyeshadow Palette with Mirror", price: 19.99, description: "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.", image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp" }, { id: 3, name: "Powder Canister", price: 14.99, description: "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.", image: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp" }, { id: 4, name: "Red Lipstick", price: 12.99, description: "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.", image: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp" }, { id: 5, name: "Red Nail Polish", price: 8.99, description: "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.", image: "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp" }, { id: 6, name: "Calvin Klein CK One", price: 49.99, description: "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.", image: "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp" }, { id: 7, name: "Chanel Coco Noir Eau De", price: 129.99, description: "Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.", image: "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp" }, { id: 8, name: "Dior J'adore", price: 89.99, description: "J'adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.", image: "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp" }, { id: 9, name: "Dolce Shine Eau de", price: 69.99, description: "Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance, featuring notes of mango, jasmine, and blonde woods. It's a joyful and youthful scent.", image: "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp" }, { id: 10, name: "Gucci Bloom Eau de", price: 79.99, description: "Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It's a modern and romantic scent.", image: "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp" }, { id: 11, name: "Annibale Colombo Bed", price: 1899.99, description: "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.", image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp" }, { id: 12, name: "Annibale Colombo Sofa", price: 2499.99, description: "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.", image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp" }, { id: 13, name: "Bedside Table African Cherry", price: 299.99, description: "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.", image: "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp" }, { id: 14, name: "Knoll Saarinen Executive Conference Chair", price: 499.99, description: "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.", image: "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp" }, { id: 15, name: "Wooden Bathroom Sink With Mirror", price: 799.99, description: "The Wooden Bathroom Sink with Mirror is a unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.", image: "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp" }, { id: 16, name: "Apple", price: 1.99, description: "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.", image: "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp" }, { id: 17, name: "Beef Steak", price: 12.99, description: "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.", image: "https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp" }, { id: 18, name: "Cat Food", price: 8.99, description: "Nutritious cat food formulated to meet the dietary needs of your feline friend.", image: "https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp" }, { id: 19, name: "Chicken Meat", price: 9.99, description: "Fresh and tender chicken meat, suitable for various culinary preparations.", image: "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp" }, { id: 20, name: "Cooking Oil", price: 4.99, description: "Versatile cooking oil suitable for frying, sautéing, and various culinary applications.", image: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp" } 

];
let html = "";

let container = document.getElementById("products-container");

for (let i = 0; i < products.length; i++) {

    html += `

    <div class="product-card">

        <img
        class="product-image"
        src="${products[i].image}"
        alt="${products[i].name}"
        >

        <div class="content">

            <p class="price">$${products[i].price}</p>

            <h3>${products[i].name}</h3>

            <p class="desc">
                ${products[i].description.slice(0,70)}...
            </p>

            <button class="add-to-cart-btn">
                Order Now
            </button>

        </div>

    </div>

    `;
}

container.innerHTML = html;