document.addEventListener("DOMContentLoaded", () => {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalSpan = document.getElementById("cart-total");
    const cartCountSpans = document.querySelectorAll("#cart-count");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpans.forEach(span => {
            span.textContent = totalItems;
        });
    }

    function renderCartItems() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = "<p>Votre panier est vide.</p>";
            cartTotalSpan.textContent = "0.00€";
            return;
        }

        cartItemsContainer.innerHTML = "";
        let total = 0;

        cart.forEach(item => {
            const itemDiv = document.createElement("div");
            itemDiv.classList.add("cart-item");
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>Prix: ${item.price.toFixed(2)}€</p>
                    <div class="cart-item-quantity">
                        <button data-id="${item.id}" data-action="decrease">-</button>
                        <span>${item.quantity}</span>
                        <button data-id="${item.id}" data-action="increase">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash-alt"></i> Supprimer</button>
                </div>
                <p class="cart-item-total">${(item.price * item.quantity).toFixed(2)}€</p>
            `;
            cartItemsContainer.appendChild(itemDiv);
            total += item.price * item.quantity;
        });

        cartTotalSpan.textContent = `${total.toFixed(2)}€`;
        updateCartCount();
    }

    function handleCartAction(e) {
        const target = e.target;
        const productId = target.dataset.id;
        const action = target.dataset.action;

        if (!productId) return;

        const existingItemIndex = cart.findIndex(item => item.id == productId);

        if (action === "increase") {
            if (existingItemIndex > -1) {
                cart[existingItemIndex].quantity++;
            }
        } else if (action === "decrease") {
            if (existingItemIndex > -1) {
                if (cart[existingItemIndex].quantity > 1) {
                    cart[existingItemIndex].quantity--;
                } else {
                    cart.splice(existingItemIndex, 1);
                }
            }
        } else if (target.classList.contains("remove-item")) {
            if (existingItemIndex > -1) {
                cart.splice(existingItemIndex, 1);
            }
        }
        saveCart();
        renderCartItems();
    }

    cartItemsContainer.addEventListener("click", handleCartAction);

    renderCartItems();
});