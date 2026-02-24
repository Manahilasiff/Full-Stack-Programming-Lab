// Store products in an array
let cart = [];

// Function using Rest operator
function addToCart(...items) {
    cart.push(...items);   // Spread to add multiple items
}

// Add products
addToCart("Laptop", "Headphones", "Mouse", "Keyboard");

// Use Spread operator to clone cart
const clonedCart = [...cart];

// Use Array Destructuring
const [firstItem, ...remainingItems] = clonedCart;

// Display results
const outputDiv = document.getElementById("output");

outputDiv.innerHTML = `
    <div class="cart-box">
        <p><strong>Total Items:</strong> ${cart.length}</p>
        <p><strong>First Item:</strong> ${firstItem}</p>
        <p><strong>Remaining Items:</strong> ${remainingItems.join(", ")}</p>
        <p><strong>Updated Cart:</strong> ${clonedCart.join(", ")}</p>
    </div>
`;