// --- تحديث عداد السلة ---
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countElement = document.getElementById("cart-count");
    
    if (cart.length > 0) {
        countElement.innerText = cart.length;
        countElement.style.display = "inline-block";
    } else {
        countElement.style.display = "none";
    }
}

// --- استدعاء العداد عند فتح الصفحة ---
updateCartCount();

// --- قاعدة بيانات المنتجات ---
const products = [
    { id: 1, name: "سماعة Sony مانعة للضوضاء", price: 8500, category: "headphone", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 2, name: "كاميرا Canon احترافية", price: 25000, category: "camera", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 3, name: "ساعة Apple Watch Ultra", price: 32000, category: "watch", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 4, name: "سماعة AirPods Max", price: 22000, category: "headphone", img: "https://images.unsplash.com/photo-1628202926206-c63a34b1618f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 5, name: "كاميرا Fujifilm فورية", price: 5500, category: "camera", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 6, name: "ساعة ذكية كلاسيك", price: 4500, category: "watch", img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
];

// --- عرض المنتجات في صفحة المتجر ---
const productsGrid = document.getElementById("products-grid");
if (productsGrid) {
    products.forEach(product => {
        productsGrid.innerHTML += `
            <div class="card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString()} جنية</p>
                <button class="btn" onclick="addToCart(${product.id})">أضف للسلة</button>
            </div>
        `;
    });
}

// --- إضافة منتج للسلة ---
function addToCart(id) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find(p => p.id === id);
    
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    
    showNotification(`تم إضافة "${product.name}" للسلة بنجاح!`);
    updateCartCount();
}

// --- عرض السلة ---
const cartTable = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");

if (cartTable) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cartTable.innerHTML = "";
    if(cart.length === 0) {
        cartTable.innerHTML = "<tr><td colspan='3' style='text-align:center;'>السلة فارغة</td></tr>";
    }

    cart.forEach((item, index) => {
        total += item.price;
        cartTable.innerHTML += `
            <tr>
                <td><img src="${item.img}" style="width:50px; height:50px; object-fit:cover; border-radius:5px; vertical-align:middle; margin-left:10px;"> ${item.name}</td>
                <td>${item.price.toLocaleString()} جنية</td>
                <td><button onclick="removeFromCart(${index})" class="delete-btn">حذف</button></td>
            </tr>
        `;
    });

    totalPriceEl.innerText = total.toLocaleString();
}

// --- حذف منتج من السلة ---
function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// --- رسالة الإشعار ---
function showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification-toast show";
    notification.innerText = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.className = notification.className.replace("show", "");
        setTimeout(() => { document.body.removeChild(notification); }, 500);
    }, 3000);
}

// --- فلترة المنتجات ---
function filterProducts(category, btnElement = null) {
    const productsGrid = document.getElementById("products-grid");
    productsGrid.innerHTML = ""; 

    products.forEach(product => {
        if (category === 'all' || product.category === category) {
            productsGrid.innerHTML += `
                <div class="card">
                    <img src="${product.img}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price.toLocaleString()} جنية</p>
                    <button class="btn" onclick="addToCart(${product.id})">أضف للسلة</button>
                </div>
            `;
        }
    });

    if (btnElement) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }
}
