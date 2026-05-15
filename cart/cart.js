const cartContainer = document.getElementById(
    "cartContainer"
);

const totalPrice = document.getElementById(
    "totalPrice"
);

displayCartItems();

function displayCartItems(){

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    cartContainer.innerHTML = "";

    let total = 0;

    if(cart.length === 0){

        cartContainer.innerHTML = `
            <h2>Your cart is empty</h2>
        `;

        totalPrice.innerHTML = "";

        return;
    }

    cart.forEach((product, index) => {

        total += product.price;

        const cartCard = document.createElement("div");

        cartCard.classList.add("cart-card");

        cartCard.innerHTML = `

            <img
                src="${product.thumbnail}"
                alt="${product.title}"
                class="cart-image"
            >

            <div class="cart-details">

                <h3>${product.title}</h3>

                <p>${product.category}</p>

                <p class="cart-price">
                    ₹ ${product.price}
                </p>

            </div>

            <button
                class="remove-btn"
                onclick="removeItem(${index})"
            >
                Remove
            </button>
        `;

        cartContainer.appendChild(cartCard);
    });

    totalPrice.innerHTML = `
        Total : ₹ ${total}
    `;
}

function removeItem(index){

    const confirmDelete = confirm(
        "Remove item from cart?"
    );

    if(!confirmDelete){
        return;
    }

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCartItems();
}

document.getElementById("homeBtn")

.addEventListener("click", () => {

    window.location.href =
        "../home/home.html";
});