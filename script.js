// رقم هاتفك المحمول على واتساب لتلقي الطلبات عليه (اكتبه بالصيغة الدولية بدون أصفار أو علامة +)
// مثال لمصر: 201012345678
const MY_WHATSAPP_NUMBER = "201069640542"; 

// تحميل المنتجات المخزنة أو تعيين منتجات افتراضية رائعة وجذابة
let products = JSON.parse(localStorage.getItem('techno_products')) || [
    { name: "iPhone 15 Pro Max - 256GB", price: 54000, imgUrl: "", icon: "📱" },
    { name: "MacBook Pro M3 Chip", price: 78000, imgUrl: "", icon: "💻" },
    { name: "سماعة AirPods Max اللاسلكية", price: 22000, imgUrl: "", icon: "🎧" }
];

let cart = [];

// تبديل الأقسام (رئيسية / لوحة تحكم)
function showSection(section) {
    const storeSec = document.getElementById('store-section');
    const adminSec = document.getElementById('admin-section');
    const links = document.querySelectorAll('nav ul li a');

    links.forEach(l => l.classList.remove('active'));

    if (section === 'store') {
        storeSec.style.display = 'block';
        adminSec.style.display = 'none';
        event.target.classList.add('active');
    } else {
        storeSec.style.display = 'none';
        adminSec.style.display = 'block';
        event.target.classList.add('active');
    }
}

// عرض المنتجات في الصفحة
function renderProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    products.forEach((product, index) => {
        // تحديد هل نستخدم رابط صورة أم الأيقونة الافتراضية
        let mediaHtml = product.imgUrl ? `<img src="${product.imgUrl}" alt="${product.name}">` : product.icon;

        container.innerHTML += `
            <div class="product-card">
                <div class="product-img-holder">
                    ${mediaHtml}
                </div>
                <div class="product-details">
                    <h3>${product.name}</h3>
                    <div class="product-price">${product.price.toLocaleString()} ج.م</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${index})"><i class="fas fa-shopping-cart"></i> إضافة للسلة</button>
                </div>
            </div>
        `;
    });
}

// إضافة منتج جديد من لوحة التحكم
function addNewProduct() {
    const name = document.getElementById('prod-name').value;
    const price = document.getElementById('prod-price').value;
    const imgUrl = document.getElementById('prod-img-url').value;
    const icon = document.getElementById('prod-icon').value;

    if (!name || !price) {
        alert('يرجى كتابة اسم الجهاز وتحديد سعره كشرط أساسي!');
        return;
    }

    products.push({
        name: name,
        price: Number(price),
        imgUrl: imgUrl,
        icon: icon
    });

    localStorage.setItem('techno_products', JSON.stringify(products));

    // تنظيف الحقول
    document.getElementById('prod-name').value = '';
    document.getElementById('prod-price').value = '';
    document.getElementById('prod-img-url').value = '';

    alert('تم نشر جهازك الجديد بنجاح في المعرض!');
    showSection('store');
    renderProducts();
}

// فتح وإغلاق السلة الجانبية
function toggleCartView() {
    document.getElementById('cart-sidebar').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
}

// إضافة منتج للسلة
function addToCart(index) {
    const selectedProd = products[index];
    cart.push(selectedProd);
    updateCartUI();
}

// حذف منتج من السلة
function removeFromCart(cartIndex) {
    cart.splice(cartIndex, 1);
    updateCartUI();
}

// تحديث واجهة السلة والعدادات الحسابية
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';

    if(cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">السلة فارغة حالياً.. ابدأ بالتسوق!</p>';
        document.getElementById('cart-total-price').innerText = "0 ج.م";
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span>${item.price.toLocaleString()} ج.م</span>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${index})"><i class="fas fa-trash-alt"></i></button>
            </div>
        `;
    });

    document.getElementById('cart-total-price').innerText = total.toLocaleString() + " ج.م";
}

// إرسال الطلب بشكل سحري واحترافي عبر الواتساب
function checkoutViaWhatsApp() {
    if (cart.length === 0) {
        alert('سلتك فارغة، يرجى إضافة أجهزة لشرائها أولاً!');
        return;
    }

    let message = "مرحباً *تكنو ستور*، أريد طلب الأجهزة التالية:\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        message += `${index + 1}) *${item.name}* - السعر: ${item.price.toLocaleString()} ج.م\n`;
        total += item.price;
    });

    message += `\n💵 *الإجمالي الكلي:* ${total.toLocaleString()} ج.م\n`;
    message += "يرجى التواصل معي لتأكيد الشحن والاستلام.";

    // تشفير الرسالة لتناسب روابط الإنترنت
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // فتح المحادثة الفورية
    window.open(whatsappUrl, '_blank');
}

// تشغيل النظام فور فتح الموقع
renderProducts();