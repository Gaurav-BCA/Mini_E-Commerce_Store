let cart = [];

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const id = parseInt(button.dataset.id);
        const price = parseFloat(button.dataset.price);
        const name = button.dataset.name; // <-- Get product name

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }
        updateCartDisplay();
    });
});

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const totalElement = document.getElementById('total-price');
    let total = 0;
    cartItems.innerHTML = '';
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
        <div>
        <p><strong>${item.name}</strong></p> <!-- Use name here -->
        <p>Quantity: ${item.quantity} \nPrice: $${item.price.toFixed(2)}</p>
        </div>
        <div>
        <button onclick="adjustQuantity(${index}, -1)">Remove</button>
        <button onclick="adjustQuantity(${index}, 1)">Add</button>
        </div>
        `;
        console.log(item.price.toFixed(2));
        cartItems.appendChild(itemElement);
    });

    totalElement.textContent = total.toFixed(2);
}

function adjustQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartDisplay();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}
