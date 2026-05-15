let allProducts = [];

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const loading = document.getElementById("loading");
const cartCount = document.getElementById("cartCount");

fetchProducts();

function fetchProducts(){

    fetch("https://dummyjson.com/products")

    .then((response) => {
        return response.json();
    })

    .then((data) => {

        allProducts = data.products.filter((product) => {

    return !product.title.toLowerCase().includes("beef");
    });
        localStorage.setItem(
            "allProducts",
            JSON.stringify(allProducts)
        );

        displayProducts(allProducts);

        loading.style.display = "none";
        updateCartCount();
    })

    .catch((error) => {

        console.log(error);

        loading.innerText = "Failed to load products";
    });
}

function displayProducts(products){

    productContainer.innerHTML = "";

    if(products.length === 0){

        productContainer.innerHTML = `
            <h2>No products found</h2>
        `;

        return;
    }

    products.forEach((product) => {

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        productCard.innerHTML = `

            <img
                src="${product.thumbnail}"
                alt="${product.title}"
                class="product-image"
            >

            <div class="product-details">

                <h3>${product.title}</h3>

                <p class="category">
                    ${product.category}
                </p>

                <p class="price">
                    ₹ ${product.price}
                </p>

                <button
                    class="details-btn"
                    onclick="viewDetails(${product.id})"
                >
                    View Details
                </button>

            </div>
        `;

        productContainer.appendChild(productCard);
    });
}

searchInput.addEventListener("input", (event) => {

    const searchValue = event.target.value.toLowerCase();

    const filteredProducts = allProducts.filter((product) => {

        return (
            product.title.toLowerCase().includes(searchValue) ||

            product.category.toLowerCase().includes(searchValue)
        );
    });

    displayProducts(filteredProducts);
});

function viewDetails(productId){

    localStorage.setItem(
        "selectedProductId",
        productId
    );

    window.location.href =
        "../details/details.html";
}

document.getElementById("cartBtn")

.addEventListener("click", () => {

    window.location.href =
        "../cart/cart.html";
});

function updateCartCount(){

    const cart =
        JSON.parse(localStorage.getItem("cart"))
        || [];

    cartCount.innerText = cart.length;
}