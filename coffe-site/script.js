let cart = []
const products = [
    { id: 1, name: 'Эспрессо', price: 150, image: 'images/espresso.jpg', description: 'Крепкий и бодрящий' },
    { id: 2, name: 'Латте', price: 250, image: 'images/latte.jpg', description: 'Нежный и молочный' },
    { id: 3, name: 'Капучино', price: 200, image: 'images/cappuccino.jpg', description: 'Насыщенный с пышной пенкой' }
]

const TotalSum = (cartItems) => {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
};

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartDisplay();
        alert(`${product.name} добавлен в корзину!`);
    }
};

const clearCart = () => {
    cart = [];
    updateCartDisplay();
};

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
};

const displayProducts = (filteredProducts) => {
    const catalogGrid = document.getElementById('catalogGrid');
    catalogGrid.innerHTML = '';
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">${product.price} ₽</div>
            <button onclick="addToCart(${product.id})">В корзину</button>
        `;
        catalogGrid.appendChild(productCard);
    });
};

const applyPriceFilter = () => {
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || 500;
    
    const filteredProducts = products.filter(product => 
        product.price >= minPrice && product.price <= maxPrice
    );
    
    displayProducts(filteredProducts);
};

const resetFilter = () => {
    document.getElementById('minPrice').value = 0;
    document.getElementById('maxPrice').value = 500;
    displayProducts(products);
};

const updateCartDisplay = () => {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<li>Корзина пуста</li>';
    } else {
        cartItems.innerHTML = '';
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <span>${item.name} - ${item.price} ₽</span>
                <button onclick="removeFromCart(${index})">Удалить</button>
            `;
            cartItems.appendChild(li);
        });
    }
    const total = TotalSum(cart);
    cartTotal.textContent = `Общая сумма: ${total} ₽`;
};

const checkout = () => {
    if (cart.length === 0) {
        alert('Корзина пуста! Добавьте товары перед оплатой');
    } else {
        alert('Спасибо за покупку! Оплата прошла успешно');
        clearCart();
    }
};
function saveCartToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
}
function renderCart() {
    console.log('Корзина обновлена:', cart);
}
function addToCart(product) {
    cart.push(product);
    saveCartToLocalStorage();
    renderCart();
}
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToLocalStorage();
    renderCart();
}
function clearCart() {
    cart = [];
    saveCartToLocalStorage();
    renderCart();
}
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    updateCartDisplay();
    loadCartFromLocalStorage();
    document.getElementById('applyFilterBtn').addEventListener('click', applyPriceFilter);
    document.getElementById('resetFilterBtn').addEventListener('click', resetFilter);
    document.getElementById('checkoutBtn').addEventListener('click', checkout);
    document.getElementById('clearCartBtn').addEventListener('click', clearCart);
});
