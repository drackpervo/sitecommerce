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
            name: 'Ordinateur Portable',
            image: 'https://images.unsplash.com/photo-1517336714730-bc55bd13735f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            price: 1200.00,
            description: 'Un ordinateur portable puissant pour le travail et le jeu.'
        },
        {
            id: 2,
            name: 'Smartphone Dernière Génération',
            image: 'https://images.unsplash.com/photo-1520921200586-ae7b764e528b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            price: 850.00,
            description: 'Capturez chaque instant avec une clarté incroyable.'
        },
        {
            id: 3,
            name: 'Casque Audio Sans Fil',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06f2e2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            price: 150.00,
            description: 'Immergez-vous dans un son de haute qualité.'
        },
        {
            id: 4,
            name: 'Montre Connectée Sport',
            image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            price: 250.00,
            description: 'Suivez vos performances et restez connecté.'
        }
    ];

    // Function to display products
    function displayProducts() {
        productGrid.innerHTML = ''; // Clear existing products
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">${product.price}€</p>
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