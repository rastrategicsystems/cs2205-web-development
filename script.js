// --- GLOBAL MESSAGE WRAPPER ---
function showMessage(message) {
    alert(message);
}

// --- 1. SUBSCRIBE BUTTON (All Pages) ---
const subscribeBtn = document.getElementById("subscribeBtn");
if (subscribeBtn) {
    subscribeBtn.addEventListener("click", () => {
        showMessage("Thank you for subscribing.");
    });
}

// --- 2. SHOPPING CART LOGIC (Gallery Page - sessionStorage) ---
// Initialize cart from sessionStorage or as an empty array
let cartItems = JSON.parse(sessionStorage.getItem("cartItems")) || [];

// Add to Cart Buttons
const addToCartBtns = document.querySelectorAll(".addToCartBtn");
addToCartBtns.forEach(btn => {
    btn.addEventListener("click", function() {
        // Grab the item name from the <p> tag right above the clicked button
        let itemName = this.previousElementSibling.innerText;
        
        // Push to array and save to sessionStorage
        cartItems.push(itemName);
        sessionStorage.setItem("cartItems", JSON.stringify(cartItems));
        showMessage("Item added to the cart: " + itemName);
    });
});

// View Cart Button & Modal logic
const viewCartBtn = document.getElementById("viewCartBtn");
const cartModal = document.getElementById("cartModal");

if (viewCartBtn && cartModal) {
    viewCartBtn.addEventListener("click", () => {
        // Toggle the cart modal's visibility
        if (cartModal.style.display === "none") {
            cartModal.style.display = "block";
            displayCartItems();
        } else {
            cartModal.style.display = "none";
        }
    });
}

function displayCartItems() {
    const cartList = document.getElementById("cartItems");
    if(cartList) {
        cartList.innerHTML = ""; // Clear existing list
        
        // Populate list from the array
        if (cartItems && cartItems.length > 0) {
            for (let i = 0; i < cartItems.length; i++) {
                let listItem = document.createElement("li");
                listItem.textContent = cartItems[i];
                cartList.appendChild(listItem);
            }
        } else {
            cartList.innerHTML = "<li>Your cart is empty.</li>";
        }
    }
}

// Clear Cart Button
const clearCartBtn = document.getElementById("clearCartBtn");
if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
        cartItems = []; // Empty the array
        sessionStorage.removeItem("cartItems"); // Remove from storage
        displayCartItems(); // Update the visual cart
        showMessage("Cart cleared.");
    });
}

// Process Order Button
const processOrderBtn = document.getElementById("processOrderBtn");
if (processOrderBtn) {
    processOrderBtn.addEventListener("click", () => {
        if (cartItems.length > 0) {
            cartItems = []; 
            sessionStorage.removeItem("cartItems");
            displayCartItems();
            showMessage("Thank you for your order.");
        } else {
            showMessage("Your cart is empty!");
        }
    });
}

// --- 3. CONTACT FORM LOGIC (About Us Page - localStorage) ---
const feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(e) {
        e.preventDefault(); // Prevent page reload so JS can run

        // Get form values
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const orderType = document.getElementById("orderType").value;
        const message = document.getElementById("message").value;

        // Create data object
        const customerInfo = {
            name: name,
            email: email,
            orderType: orderType,
            message: message
        };

        // Save object to localStorage using the email as the storage key
        localStorage.setItem(email, JSON.stringify(customerInfo));

        showMessage("Thank you for your message, " + name + "!");
        feedbackForm.reset(); // Clear the form fields
    });
}