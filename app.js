// Yuborish tugmasini bosganda input qiymatini olish
const inputBtn = document.querySelector('.input-button button');
const userInput = document.getElementById('userInput');

inputBtn.addEventListener('click', () => {
    const inputValue = userInput.value.trim();
    if (inputValue) {
        console.log("Foydalanuvchi matni:", inputValue);
        userInput.value = ""; // inputni tozalash
    } else {
        alert("Iltimos, matn kiriting.");
    }
});



document.addEventListener('DOMContentLoaded', () => {
    const hearts = document.querySelectorAll('.fa-heart');

    hearts.forEach(icon => {
        icon.addEventListener('click', () => {
            if (icon.classList.contains('fa-regular')) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
                icon.style.color = 'red';
            } else {
                icon.classList.remove('fa-solid');
                icon.classList.add('fa-regular');
                icon.style.color = ''; // default rang (odatda qora)
            }
        });
    });
});





// Savat funksiyalari
document.addEventListener('DOMContentLoaded', function() {
    // Savat obyekti
    let cart = {
        items: [],
        total: 0,
        
        // Mahsulot qo'shish
        addItem: function(id, title, price) {
            const existingItem = this.items.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.items.push({
                    id: id,
                    title: title,
                    price: price,
                    quantity: 1
                });
            }
            
            this.calculateTotal();
            this.updateCartUI();
            this.saveToLocalStorage();
        },
        
        // Mahsulotni o'chirish
        removeItem: function(id) {
            this.items = this.items.filter(item => item.id !== id);
            this.calculateTotal();
            this.updateCartUI();
            this.saveToLocalStorage();
        },
        
        // Savatni tozalash
        clearCart: function() {
            this.items = [];
            this.total = 0;
            this.updateCartUI();
            this.saveToLocalStorage();
        },
        
        // Umumiy summani hisoblash
        calculateTotal: function() {
            this.total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        },
        
        // Savat interfeysini yangilash
        updateCartUI: function() {
            const cartItemsElement = document.getElementById('cart-items');
            const totalPriceElement = document.getElementById('total-price');
            const cartCountElement = document.querySelector('.cart-count');
            
            // Savatdagi mahsulotlar ro'yxati
            cartItemsElement.innerHTML = '';
            
            if (this.items.length === 0) {
                cartItemsElement.innerHTML = '<p>Savat bo\'sh</p>';
            } else {
                this.items.forEach(item => {
                    const itemElement = document.createElement('div');
                    itemElement.className = 'cart-item';
                    itemElement.innerHTML = `
                        <span>${item.title} (${item.quantity}x)</span>
                        <span>${(item.price * item.quantity).toLocaleString()} so'm</span>
                        <button class="remove-item" data-id="${item.id}">×</button>
                    `;
                    cartItemsElement.appendChild(itemElement);
                });
            }
            
            // Umumiy summa
            totalPriceElement.textContent = this.total.toLocaleString();
            
            // Savatdagi mahsulotlar soni
            const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
            if (cartCountElement) {
                cartCountElement.textContent = totalItems;
            } else if (totalItems > 0) {
                const cartIcon = document.getElementById('cart-icon');
                const countElement = document.createElement('span');
                countElement.className = 'cart-count';
                countElement.textContent = totalItems;
                cartIcon.appendChild(countElement);
            } else {
                const existingCount = document.querySelector('.cart-count');
                if (existingCount) existingCount.remove();
            }
        },
        
        // LocalStorage ga saqlash
        saveToLocalStorage: function() {
            localStorage.setItem('asaxiyCart', JSON.stringify(this.items));
        },
        
        // LocalStorage dan yuklash
        loadFromLocalStorage: function() {
            const savedCart = localStorage.getItem('asaxiyCart');
            if (savedCart) {
                this.items = JSON.parse(savedCart);
                this.calculateTotal();
                this.updateCartUI();
            }
        }
    };
    
    // LocalStorage dan savatni yuklash
    cart.loadFromLocalStorage();
    
    // Savat ikonkasi hover effekti
    const cartIcon = document.getElementById('cart-icon');
    const cartDropdown = document.getElementById('cart-dropdown');
    
    cartIcon.addEventListener('mouseenter', () => {
        cartDropdown.style.display = 'block';
    });
    
    cartIcon.addEventListener('mouseleave', (e) => {
        // Agar sichqoncha savat oynasiga o'tgan bo'lsa, yopilmasin
        if (!cartDropdown.contains(e.relatedTarget)) {
            cartDropdown.style.display = 'none';
        }
    });
    
    cartDropdown.addEventListener('mouseleave', () => {
        cartDropdown.style.display = 'none';
    });
    
    // Mahsulotlarni savatga qo'shish
    document.querySelectorAll('#own').forEach(button => {
        button.addEventListener('click', function() {
            const bookCard = this.closest('.book-card');
            const id = bookCard.getAttribute('data-id') || Math.random().toString(36).substr(2, 9);
            const title = bookCard.querySelector('h3').textContent;
            const price = parseInt(bookCard.querySelector('.price').textContent.replace(/\D/g, ''));
            
            cart.addItem(id, title, price);
            
            // Animatsiya effekti
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
        });
    });
    
    // Savatdan mahsulotni o'chirish
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-item')) {
            const id = e.target.getAttribute('data-id');
            cart.removeItem(id);
        }
    });
    
    // Savatni tozalash
    document.getElementById('clear-cart').addEventListener('click', function() {
        if (confirm('Haqiqatan ham savatni tozalamoqchimisiz?')) {
            cart.clearCart();
        }
    });
    
    // Sotib olish tugmasi
    document.getElementById('buy-now').addEventListener('click', function() {
        if (cart.items.length === 0) {
            alert('Savat bo\'sh!');
        } else {
            alert(`Sotib olish uchun umumiy summa: ${cart.total.toLocaleString()} so'm`);
            // Bu yerda to'lov tizimiga yo'naltirishingiz mumkin
        }
    });
    
    // Sevimlilarga qo'shish
    document.querySelectorAll('.favorite-icon').forEach(icon => {
        icon.addEventListener('click', function() {
            this.classList.toggle('fa-regular');
            this.classList.toggle('fa-solid');
            this.style.color = this.classList.contains('fa-solid') ? 'red' : '';
        });
    });
});