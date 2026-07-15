document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    const productGrid = document.querySelector('.product-grid');
    const cartCountSpans = document.querySelectorAll('#cart-count');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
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

    // Toggle Navbar for Mobile
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        burger.classList.toggle('toggle');
    });

    // Dummy Product Data
    const products = [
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
        },
        {
            id: 11,
            name: "Souris Gamer",
            image: "https://images.unsplash.com/photo-1589254065902-6c17b4c9a63b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 49.99,
            description: "Précision et confort pour les jeux."
        },
        {
            id: 12,
            name: "Écran PC 27 pouces",
            image: "https://images.unsplash.com/photo-1593340578854-3e9a4f6a9c1e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 299.99,
            description: "Visualisation immersive avec des couleurs éclatantes."
        },
        {
            id: 13,
            name: "Webcam HD",
            image: "https://images.unsplash.com/photo-1596328373307-e5658e0a8b1b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 79.99,
            description: "Qualité vidéo supérieure pour vos appels et streams."
        },
        {
            id: 14,
            name: "Microphone Professionnel",
            image: "https://images.unsplash.com/photo-1563273767-f2747d2f9d86?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 129.99,
            description: "Son clair et net pour l'enregistrement et le streaming."
        },
        {
            id: 15,
            name: "Imprimante Multifonction",
            image: "https://images.unsplash.com/photo-1589330970783-690226c6d0d2?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: 199.99,
            description: "Imprimez, copiez, numérisez avec un seul appareil."
        }
    ];

    // Function to display products
    function displayProducts() {
        productGrid.innerHTML = ''; // Clear existing products
        // Only display a subset of products on the homepage
        products.slice(0, 4).forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">${product.price.toFixed(2)}€</p>
                <button data-id="${product.id}">Ajouter au panier</button>
            `;
            productGrid.appendChild(productCard);
        });
    }

    displayProducts();
    updateCartCount(); // Initialize cart count on page load

    // Add to cart functionality
    productGrid.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const productId = e.target.dataset.id;
            const product = products.find(p => p.id == productId);
            if (product) {
                addToCart(product);
            }
        }
    });
});
