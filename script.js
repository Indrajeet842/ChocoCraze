// 1. DATA: 12 Products with CORRECT BRAND IMAGES
const products = [
    { 
        id: 1, 
        name: "Lindt Excellence 90%", 
        price: 550, 
        brand: "Lindt", 
        // Dark Chocolate Bar
        img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 2, 
        name: "Ferrero Rocher Pack", 
        price: 950, 
        brand: "Ferrero", 
        // Real Ferrero Image
        img: "https://images.unsplash.com/photo-1548741487-18d363dc4469?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 3, 
        name: "Cadbury Silk Smooth", 
        price: 180, 
        brand: "Cadbury", 
        // Smooth Milk Chocolate Bar
        img: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 4, 
        name: "Lindt Truffles", 
        price: 1200, 
        brand: "Lindt", 
        // Lindt Truffles Image
        img: "https://images.unsplash.com/photo-1548848221-0c2e497ed557?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 5, 
        name: "Hershey's Kisses", 
        price: 300, 
        brand: "Hershey", 
        // Silver Foil Chocolate Drops (Kisses style)
        img:"https://www.hersheyland.in/our-brands/kisses/_jcr_content/root/container/container/section_1734280765_c/col1/section/col1/image.coreimg.jpeg/1646323206402/kisses-rtb-image-01.jpeg"
    },
    { 
        id: 6, 
        name: "Godiva Gold Gift", 
        price: 1500, 
        brand: "Godiva", 
        // Gold Gift Box
        img: "https://images-na.ssl-images-amazon.com/images/I/513XcdTFnSL.jpg" 
    },
    { 
        id: 7, 
        name: "Bournville Dark", 
        price: 100, 
        brand: "Cadbury", 
        // Dark Chocolate
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGSwOqDMW77k4Dhl_dIlmrWwY8pJF2g6rd-A&s" 
    },
    { 
        id: 8, 
        name: "KitKat Chunky", 
        price: 150, 
        brand: "Nestle", 
        // Wafer Chocolate Bar (KitKat Style)
        img:"https://www.jiomart.com/images/product/original/rvyot5p5rl/kitkat-chunky-hazelnut-cream-42-g-product-images-orvyot5p5rl-p605073381-0-202309290601.jpg?im=Resize=(1000,1000)" 
    },
    { 
        id: 9, 
        name: "Milky Bar White", 
        price: 50, 
        brand: "Nestle", 
        // White Chocolate Bar
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB0uCv_GqEMUkt3erUr9X1tV52ApdIjnnHig&s" 
    },
    { 
        id: 10, 
        name: "Amul Dark 90%", 
        price: 120, 
        brand: "Amul", 
        // Dark Bar
        img: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 11, 
        name: "Toblerone Gold", 
        price: 250, 
        brand: "Cadbury", 
        // Triangle Chocolate (Toblerone Style)
        img: "https://cdn11.bigcommerce.com/s-lbtzfspbze/images/stencil/760x760/products/3757/6173/Tone1_Milk_OpenTab_New-600__69270.1586078057.png?c=2"
    },
    { 
        id: 12, 
        name: "Valentine Hearts", 
        price: 450, 
        brand: "Cadbury", 
        // Heart Shaped Chocolates
        img: "https://images-cdn.ubuy.co.in/634f16035e12f63eaf1e1259-godiva-chocolatier-valentine-s-fabric.jpg" 
    }
];

let cart = [];

// Initialize Page
window.onload = () => {
    renderProducts(products);
};

function scrollToShop() {
    document.getElementById('shop-section').scrollIntoView({behavior: 'smooth'});
}

// 2. RENDER PRODUCTS
function renderProducts(list) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = "";

    if(list.length === 0) {
        grid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #888;'>No chocolates found!</p>";
        return;
    }

    list.forEach(item => {
        const card = `
            <div class="card">
                <img src="${item.img}" alt="${item.name}">
                <div class="card-body">
                    <div>
                        <div class="brand">${item.brand}</div>
                        <h3>${item.name}</h3>
                        <div class="price">₹${item.price}</div>
                    </div>
                    <button class="btn-add" onclick="addToCart(${item.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// 3. FILTER LOGIC
function filterProducts() {
    const maxPrice = document.getElementById('price-range').value;
    const selectedBrand = document.getElementById('brand-select').value;
    
    document.getElementById('price-val').innerText = maxPrice;

    const filtered = products.filter(item => {
        const isPriceOkay = item.price <= maxPrice;
        const isBrandOkay = (selectedBrand === "all") || (item.brand === selectedBrand);
        return isPriceOkay && isBrandOkay;
    });

    renderProducts(filtered);
}

// 4. CART LOGIC
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
    document.getElementById('cart-sidebar').classList.add('active'); 
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const cartDiv = document.getElementById('cart-items');
    let total = 0;
    
    if(cart.length === 0) {
        cartDiv.innerHTML = "<p style='text-align:center; color:#888;'>Your cart is empty.</p>";
    } else {
        cartDiv.innerHTML = cart.map((item, index) => {
            total += item.price;
            return `
                <div class="cart-item">
                    <div>
                        <strong>${item.name}</strong><br>
                        <small>₹${item.price}</small>
                    </div>
                    <button onclick="removeItem(${index})" style="color:red; background:none; border:none; cursor:pointer;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');
    }
    
    document.getElementById('total-price').innerText = "₹" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// 5. FAKE PAYMENT
function checkout() {
    if(cart.length === 0) {
        alert("Cart is empty!");
    } else {
        const method = prompt("Choose Payment Method:\n1. Credit Card\n2. Cash on Delivery", "1");
        if(method) {
            alert("Payment Successful! Order Placed.");
            cart = [];
            updateCartUI();
            toggleCart();
        }
    }
}

// 6. FEEDBACK TO NOTEPAD
function saveFeedback() {
    const name = document.getElementById('f-name').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const msg = document.getElementById('f-msg').value.trim();

    document.querySelectorAll('.error-text').forEach(el => el.style.display = 'none');
    let isValid = true;

    if(name === "") { document.getElementById('err-name').style.display = 'block'; isValid = false; }
    if(email === "" || !email.includes("@")) { document.getElementById('err-email').style.display = 'block'; isValid = false; }
    if(msg === "") { document.getElementById('err-msg').style.display = 'block'; isValid = false; }

    if(isValid) {
        const data = `Name: ${name}\nEmail: ${email}\nFeedback: ${msg}`;
        const blob = new Blob([data], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Feedback_${name}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        alert("Feedback saved to your computer!");
        document.getElementById('f-name').value = "";
        document.getElementById('f-email').value = "";
        document.getElementById('f-msg').value = "";
    }
}