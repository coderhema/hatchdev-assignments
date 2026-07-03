import { Cart, CartItem, Product } from './cart.types';

// Initialize a cart with sample data
const cart: Cart = {
    id: 1,
    userId: 101,
    items: [
        {
            productId: 'p1',
            productName: 'Laptop',
            unitPrice: 999.99,
            quantity: 1
        },
        {
            productId: 'p2',
            productName: 'Mouse',
            unitPrice: 29.99,
            quantity: 2
        }
    ]
};

// Add item to cart - increases quantity if item exists, adds new item otherwise
function addItemToCart(cart: Cart, product: Product): void {
    const existingItem = cart.items.find(item => item.productId === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.items.push({
            productId: product.id,
            productName: product.name,
            unitPrice: product.unitPrice,
            quantity: 1
        });
    }
}

// Remove item from cart - decreases quantity or removes item if quantity is 1
function removeItemFromCart(cart: Cart, productId: string): void {
    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    if (itemIndex !== -1) {
        if (cart.items[itemIndex].quantity > 1) {
            cart.items[itemIndex].quantity -= 1;
        } else {
            cart.items.splice(itemIndex, 1);
        }
    }
}

// Calculate total price of all items in cart
function getCartTotal(cart: Cart): number {
    return cart.items.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);
}

// Display cart contents in a formatted way
function displayCart(cart: Cart): void {
    console.log(`=== Shopping Cart (ID: ${cart.id}) ===`);
    console.log(`User ID: ${cart.userId}\n`);
    console.log('Items:');
    cart.items.forEach(item => {
        console.log(`  - ${item.productName}: $${item.unitPrice} x ${item.quantity} = $${item.unitPrice * item.quantity}`);
    });
    console.log(`\nTotal: $${getCartTotal(cart)}`);
    console.log('=====================================');
}

// Example usage
addItemToCart(cart, { id: 'p3', name: 'Keyboard', description: 'Mechanical keyboard', unitPrice: 79.99, discount: null });
removeItemFromCart(cart, 'p2');
displayCart(cart);

/*
For the shopping cart, we can have features like:
|- Adding to cart
|- Removing from cart
|- View Cart
|- Sorting by price
|- Search by item name
|- get total price of the item in cart
*/
