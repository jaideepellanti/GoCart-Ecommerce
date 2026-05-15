const productDetails = document.getElementById(
    "productDetails"
);

const allProducts = JSON.parse(
    localStorage.getItem("allProducts")
);

const selectedProductId = localStorage.getItem(
    "selectedProductId"
);

displayProduct();

function displayProduct(){

    const selectedProduct = allProducts.find((product) => {

        return product.id == selectedProductId;
    });

    if(!selectedProduct){

        productDetails.innerHTML = `
            <h2>Product not found</h2>
        `;

        return;
    }

    productDetails.innerHTML = `

        <div class="details-card">

            <img
                src="${selectedProduct.thumbnail}"
                alt="${selectedProduct.title}"
                class="product-image"
            >

            <div class="product-info">

                <h2>
                    ${selectedProduct.title}
                </h2>

                <p class="category">
                    ${selectedProduct.category}
                </p>

                <p class="description">
                    ${selectedProduct.description}
                </p>

                <p class="price">
                    ₹ ${selectedProduct.price}
                </p>

                <button
                    class="add-cart-btn"
                    onclick="addToCart(${selectedProduct.id})"
                >
                    Add To Cart
                </button>

            </div>

        </div>
    `;
}

function addToCart(productId){

    const cart =
        JSON.parse(localStorage.getItem("cart"))
        || [];

    const product = allProducts.find((item) => {

        return item.id === productId;
    });

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Product added to cart");

    window.location.reload();
}

document.getElementById("backBtn")

.addEventListener("click", () => {

    window.location.href =
        "../home/home.html";
});