document.addEventListener('DOMContentLoaded', () => {

    // Elements
    const loginForm = document.getElementById('login-form');
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');
    const loginMsg = document.getElementById('login-msg');
    const loginSection = document.getElementById('login-section');
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.content-section');
    const logoutBtn = document.getElementById('logout-btn');
    const cartBtn = document.getElementById('cart-btn');

    // State
    let cart = [];

    // --- Authentication Simulation ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = loginEmail.value.trim();
        const password = loginPassword.value;
        
        if (email === 'danushprasath30@gmail.com' && password === '123456789') {
            // Success
            loginMsg.className = 'auth-msg success';
            loginMsg.innerText = 'Login successful!';
            loginEmail.classList.remove('input-error');
            loginPassword.classList.remove('input-error');
            
            setTimeout(() => {
                loginSection.classList.add('hidden');
                loginSection.classList.remove('active-section');
                mainContent.classList.remove('hidden');
                
                // Trigger reflow for animations
                void mainContent.offsetWidth;
            }, 600);
        } else {
            // Invalid credentials
            loginMsg.className = 'auth-msg error';
            loginMsg.innerText = 'Invalid credentials. Please try again.';
            loginEmail.classList.add('input-error');
            loginPassword.classList.add('input-error');
        }
    });

    logoutBtn.addEventListener('click', () => {
        mainContent.classList.add('hidden');
        loginSection.classList.remove('hidden');
        loginSection.classList.add('active-section');
        // Reset inputs and messages
        loginForm.reset();
        loginMsg.className = 'auth-msg';
        loginMsg.innerText = '';
        loginEmail.classList.remove('input-error');
        loginPassword.classList.remove('input-error');
        // Ensure home is active
        navigateTo('home-section');
    });

    // --- Navigation ---
    function navigateTo(targetId) {
        // Update active class on nav links
        navLinks.forEach(link => {
            if (link.dataset.target === targetId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Hide all sections, show target
        sections.forEach(section => {
            if (section.id === targetId) {
                section.classList.remove('hidden');
                section.classList.add('active-section');

                // re-trigger animation
                section.style.animation = 'none';
                section.offsetHeight; /* trigger reflow */
                section.style.animation = null;
            } else {
                section.classList.add('hidden');
                section.classList.remove('active-section');
            }
        });
    }

    // Attach nav listeners
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(link.dataset.target);
        });
    });

    cartBtn.addEventListener('click', () => {
        navigateTo('cart-section');
        renderCart();
    });

    // --- Dynamic Content Generation ---
    const galleryContainer = document.getElementById('dynamic-gallery');
    const shopContainer = document.getElementById('dynamic-shop');

    // Render 40 Gallery Items
    const galleryItems = [
        { img: 'assets/gym_gallery_1_1772244306149.png', label: 'Strength Zone' },
        { img: 'assets/gym_gallery_2_1772244332896.png', label: 'Cardio Deck' },
        { img: 'assets/gym_gallery_3_1772244750548.png', label: 'Free Weights' },
        { img: 'assets/gym_gallery_4_1772244771990.png', label: 'Personal Training' }
    ];

    // Seed remaining 36 gallery images
    const gymKeywords = ['gym', 'fitness', 'workout', 'bodybuilding', 'weightlifting', 'crossfit', 'yoga', 'dumbbells', 'treadmill', 'athletics'];
    for (let i = 0; i < 36; i++) {
        const keyword = gymKeywords[i % gymKeywords.length];
        galleryItems.push({
            img: `https://loremflickr.com/500/400/${keyword}?random=${i}`,
            label: `Zone ${i + 5}`
        });
    }

    galleryItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-item glass-panel';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.label}" loading="lazy">
            <div class="image-overlay"><span>${item.label}</span></div>
        `;
        galleryContainer.appendChild(div);
    });

    // Render 18 Shop Items
    const shopProducts = [
        { id: 1, name: 'Premium Whey Protein', price: 49.99, img: 'assets/gym_shop_1_1772244353518.png' },
        { id: 2, name: 'Pre-Workout Explosive', price: 34.99, img: 'https://loremflickr.com/400/400/supplement?random=2' },
        { id: 3, name: 'BCAA Amino Acids', price: 29.99, img: 'https://loremflickr.com/400/400/vitamins,gym?random=3' },
        { id: 4, name: 'Creatine Monohydrate', price: 19.99, img: 'https://loremflickr.com/400/400/powder,fitness?random=4' },
        { id: 5, name: 'Weightlifting Belt', price: 45.00, img: 'https://loremflickr.com/400/400/belt,gym?random=5' },
        { id: 6, name: 'Knee Sleeves (Pair)', price: 35.00, img: 'https://loremflickr.com/400/400/knee,sleeve?random=6' },
        { id: 7, name: 'Liquid Chalk', price: 12.50, img: 'https://loremflickr.com/400/400/chalk,gym?random=7' },
        { id: 8, name: 'Resistance Bands Set', price: 24.99, img: 'https://loremflickr.com/400/400/resistance,blends?random=8' },
        { id: 9, name: 'Gym Duffle Bag', price: 55.00, img: 'https://loremflickr.com/400/400/duffle,bag?random=9' },
        { id: 10, name: 'Stainless Steel Shaker', price: 18.00, img: 'https://loremflickr.com/400/400/shaker,bottle?random=10' },
        { id: 11, name: 'Pro Training Shirt', price: 29.99, img: 'https://loremflickr.com/400/400/shirt,fitness?random=11' },
        { id: 12, name: 'Seamless Gym Shorts', price: 32.99, img: 'https://loremflickr.com/400/400/shorts,gym?random=12' },
        { id: 13, name: 'Foam Roller', price: 22.50, img: 'https://loremflickr.com/400/400/foam,roller?random=13' },
        { id: 14, name: 'Massage Gun', price: 120.00, img: 'https://loremflickr.com/400/400/massage,gun?random=14' },
        { id: 15, name: 'Lifting Straps', price: 15.00, img: 'https://loremflickr.com/400/400/straps,gym?random=15' },
        { id: 16, name: 'Gym Towel Microfiber', price: 10.00, img: 'https://loremflickr.com/400/400/towel,gym?random=16' },
        { id: 17, name: 'Wrist Wraps', price: 14.50, img: 'https://loremflickr.com/400/400/wrist,wraps?random=17' },
        { id: 18, name: 'Performance Socks', price: 12.00, img: 'https://loremflickr.com/400/400/socks,fitness?random=18' }
    ];

    shopProducts.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card glass-panel';
        div.dataset.id = product.id;
        div.dataset.price = product.price;
        div.innerHTML = `
            <img src="${product.img}" alt="${product.name}" loading="lazy">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart-btn primary-btn outline">Add to Cart</button>
        `;
        shopContainer.appendChild(div);
    });

    // --- Cart Logic ---
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSummary = document.querySelector('.cart-summary');
    const cartTotalEl = document.getElementById('cart-total');
    const emptyMsg = document.querySelector('.empty-msg');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = card.dataset.id;
            const price = parseFloat(card.dataset.price);
            const title = card.dataset.title || card.querySelector('h3').innerText;

            addItemToCart(id, title, price);

            // Visual feedback
            const originalText = btn.innerText;
            btn.innerText = 'Added!';
            btn.style.background = 'var(--accent-primary)';
            btn.style.color = 'var(--bg-dark)';

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 1000);
        });
    });

    function addItemToCart(id, title, price) {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ id, title, price, quantity: 1 });
        }
        updateCartCount();
    }

    function removeItemFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartCount();
        renderCart();
    }

    function updateCartCount() {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.innerText = count;

        // Pulse animation on cart icon
        cartBtn.style.transform = 'scale(1.2) translateY(-2px)';
        cartBtn.style.color = 'var(--accent-primary)';
        setTimeout(() => {
            cartBtn.style.transform = '';
            cartBtn.style.color = '';
        }, 300);
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty. Go lift some heavy items and add them here!</p>';
            cartSummary.classList.add('hidden');
            return;
        }

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-info">
                    <strong>${item.title}</strong>
                    <span>x${item.quantity}</span>
                </div>
                <div>
                    <span class="accent">$${itemTotal.toFixed(2)}</span>
                    <button class="remove-btn" data-id="${item.id}" style="margin-left: 1rem;">&#10005;</button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });

        // Add event listeners for remove buttons
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                removeItemFromCart(e.target.dataset.id);
            });
        });

        cartTotalEl.innerText = total.toFixed(2);
        cartSummary.classList.remove('hidden');
    }

    // Checkout Simulation
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                alert('Thank you for your purchase! Your gear is on the way.');
                cart = [];
                updateCartCount();
                renderCart();
            }
        });
    }
});
