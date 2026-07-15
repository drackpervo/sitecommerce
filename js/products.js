document.addEventListener("DOMContentLoaded", () => {
    const allProductsGrid = document.getElementById("all-products-grid");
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

    function addToCart(product) {
        const existingItemIndex = cart.findIndex(item => item.id === product.id);
        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        saveCart();
        updateCartCount();
        alert(`${product.name} a été ajouté au panier !`);
    }

    // Dummy Product Data (More products for the products page)
    const allProducts = [
        {
            id: 1,
            name: "Ordinateur Portable",
            image: "https://images.unsplash.com/photo-1517336714730-bc55bd13735f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 1200.00,
            description: "Un ordinateur portable puissant pour le travail et le jeu."
        },
        {
            id: 2,
            name: "Smartphone Dernière Génération",
            image: "https://images.unsplash.com/photo-1520921200586-ae7b764e528b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 850.00,
            description: "Capturez chaque instant avec une clarté incroyable."
        },
        {
            id: 3,
            name: "Casque Audio Sans Fil",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06f2e2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 150.00,
            description: "Immergez-vous dans un son de haute qualité."
        },
        {
            id: 4,
            name: "Montre Connectée Sport",
            image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 250.00,
            description: "Suivez vos performances et restez connecté."
        },
        {
            id: 5,
            name: "Appareil Photo Numérique",
            image: "https://images.unsplash.com/photo-1502920807606-ee0d170f3162?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 600.00,
            description: "Capturez des souvenirs avec une qualité professionnelle."
        },
        {
            id: 6,
            name: "Tablette Tactile",
            image: "https://images.unsplash.com/photo-1561081699-f41e97666244?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 350.00,
            description: "Idéale pour le divertissement et la productivité en déplacement."
        },
        {
            id: 7,
            name: "Enceinte Portable Bluetooth",
            image: "https://images.unsplash.com/photo-1582239634024-8149f1a04975?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 80.00,
            description: "Un son puissant dans un format compact."
        },
        {
            id: 8,
            name: "Drone Pliable",
            image: "https://images.unsplash.com/photo-1507646872583-d925e016ac8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 400.00,
            description: "Capturez des vues aériennes époustouflantes avec facilité."
        },
        {
            id: 9,
            name: "Console de Jeu",
            image: "https://images.unsplash.com/photo-1587620962725-ae530467b79a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 499.99,
            description: "Plongez dans des mondes virtuels incroyables."
        },
        {
            id: 10,
            name: "Clavier Mécanique Gamer",
            image: "https://images.unsplash.com/photo-1618384218337-ee40428f57ba?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 99.99,
            description: "Réponse ultra-rapide pour des sessions de jeu intenses."
        }
    ];

    // Function to display products
    function displayAllProducts() {
        allProductsGrid.innerHTML = ""; // Clear existing products
        allProducts.forEach(product => {
            const productCard = document.createElement("div");
            productCard.classList.add("product-card");
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">${product.price.toFixed(2)}€</p>
                <button data-id="${product.id}">Ajouter au panier</button>
            `;
            allProductsGrid.appendChild(productCard);
        });
    }

    displayAllProducts();
    updateCartCount(); // Initialize cart count on page load

    // Add to cart functionality
    allProductsGrid.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const productId = e.target.dataset.id;
            const product = allProducts.find(p => p.id == productId);
            if (product) {
                addToCart(product);
            }
        }
    });
});