// مصفوفة لتخزين المنتجات (تحمل البيانات تلقائياً من ذاكرة المتصفح لو وجدت)
let products = JSON.parse(localStorage.getItem('my_products')) || [
    { name: "حاسوب محمول ذكي", price: "12,500", img: "💻" },
    { name: "هاتف ذكي Pro", price: "8,200", img: "📱" }
];

let cartCount = 0;

// دالة لعرض واجهة المتجر أو لوحة التحكم
function showSection(section) {
    if (section === 'store') {
        document.getElementById('store-section').style.display = 'block';
        document.getElementById('admin-section').style.display = 'none';
    } else {
        document.getElementById('store-section').style.display = 'none';
        document.getElementById('admin-section').style.display = 'block';
    }
}

// دالة لعرض المنتجات في الصفحة
function displayProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = ''; // تنظيف المكان أولاً

    products.forEach((product) => {
        container.innerHTML += `
            <div class="product-card">
                <div class="product-img">${product.img}</div>
                <h3>${product.name}</h3>
                <p class="price">${product.price} ج.م</p>
                <button class="btn-add" onclick="addToCart()">إضافة للسلة</button>
            </div>
        `;
    });
}

// دالة إضافة منتج جديد من لوحة التحكم
function addNewProduct() {
    const name = document.getElementById('prod-name').value;
    const price = document.getElementById('prod-price').value;
    const img = document.getElementById('prod-img').value;

    if (name === '' || price === '') {
        alert('من فضلك املأ اسم المنتج وسعره!');
        return;
    }

    // إضافة المنتج الجديد للمصفوفة
    products.push({ name: name, price: Number(price).toLocaleString(), img: img });

    // حفظ التعديلات في ذاكرة المتصفح
    localStorage.setItem('my_products', JSON.stringify(products));

    // إعادة تفريغ الحقول وتحديث العرض
    document.getElementById('prod-name').value = '';
    document.getElementById('prod-price').value = '';
    
    alert('تم إضافة منتجك الجديد بنجاح! يمكنك رؤيته في الرئيسية الآن.');
    showSection('store');
    displayProducts();
}

// دالة السلة
function addToCart() {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
}

// تشغيل عرض المنتجات فور فتح الصفحة
displayProducts();