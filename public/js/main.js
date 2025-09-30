// Main JavaScript functionality for the e-commerce app

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeAddToCart();
    initializeCart();
    initializeCheckout();
    initializeQuantityControls();
    showNotifications();
});

// Add to cart functionality
function initializeAddToCart() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productId = this.dataset.productId;
            const quantityInput = document.getElementById('quantity');
            const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
            
            addToCart(productId, quantity, this);
        });
    });
    
    // Handle form submissions for product details page
    const addToCartForm = document.querySelector('.add-to-cart-form');
    if (addToCartForm) {
        addToCartForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const button = this.querySelector('button[type="submit"]');
            const productId = button.dataset.productId;
            const quantity = parseInt(this.querySelector('#quantity').value);
            
            addToCart(productId, quantity, button);
        });
    }
}

async function addToCart(productId, quantity, button) {
    const originalText = button.innerHTML;
    
    // Show loading state
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Adding...';
    
    try {
        const response = await fetch(`/cart/add/${productId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ quantity })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showNotification('Product added to cart!', 'success');
            
            // Update button text temporarily
            button.innerHTML = '<i class="fas fa-check me-2"></i>Added!';
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 2000);
        } else {
            showNotification(data.error || 'Failed to add product to cart', 'error');
            button.innerHTML = originalText;
            button.disabled = false;
        }
    } catch (error) {
        console.error('Error adding to cart:', error);
        showNotification('Failed to add product to cart', 'error');
        button.innerHTML = originalText;
        button.disabled = false;
    }
}

// Cart functionality
function initializeCart() {
    initializeRemoveButtons();
    initializeQuantityControls();
}

function initializeRemoveButtons() {
    const removeButtons = document.querySelectorAll('.remove-item-btn');
    
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.productId;
            removeFromCart(productId, this);
        });
    });
}

async function removeFromCart(productId, button) {
    if (!confirm('Are you sure you want to remove this item from your cart?')) {
        return;
    }
    
    const cartItem = button.closest('.cart-item');
    
    try {
        const response = await fetch(`/cart/remove/${productId}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json'
            }
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Remove item with animation
            cartItem.style.opacity = '0';
            cartItem.style.transform = 'translateX(-100%)';
            
            setTimeout(() => {
                cartItem.remove();
                updateCartTotal();
                showNotification('Item removed from cart', 'success');
                
                // Check if cart is empty
                const remainingItems = document.querySelectorAll('.cart-item');
                if (remainingItems.length === 0) {
                    location.reload();
                }
            }, 300);
        } else {
            showNotification(data.error || 'Failed to remove item', 'error');
        }
    } catch (error) {
        console.error('Error removing from cart:', error);
        showNotification('Failed to remove item from cart', 'error');
    }
}

function initializeQuantityControls() {
    const quantityControls = document.querySelectorAll('.quantity-controls');
    
    quantityControls.forEach(control => {
        const decreaseBtn = control.querySelector('[data-action="decrease"]');
        const increaseBtn = control.querySelector('[data-action="increase"]');
        const input = control.querySelector('.quantity-input');
        const cartItem = control.closest('.cart-item');
        const productId = cartItem.dataset.productId;
        
        decreaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(input.value);
            if (currentValue > 1) {
                input.value = currentValue - 1;
                updateCartItemQuantity(productId, currentValue - 1);
            }
        });
        
        increaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(input.value);
            input.value = currentValue + 1;
            updateCartItemQuantity(productId, currentValue + 1);
        });
        
        input.addEventListener('change', () => {
            const newValue = parseInt(input.value);
            if (newValue < 1) {
                input.value = 1;
                updateCartItemQuantity(productId, 1);
            } else {
                updateCartItemQuantity(productId, newValue);
            }
        });
    });
}

async function updateCartItemQuantity(productId, quantity) {
    try {
        const response = await fetch(`/cart/update/${productId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ quantity })
        });
        
        if (response.ok) {
            updateCartTotal();
        } else {
            const data = await response.json();
            showNotification(data.error || 'Failed to update quantity', 'error');
        }
    } catch (error) {
        console.error('Error updating quantity:', error);
        showNotification('Failed to update quantity', 'error');
    }
}

function updateCartTotal() {
    const cartItems = document.querySelectorAll('.cart-item');
    let total = 0;
    
    cartItems.forEach(item => {
        const priceElement = item.querySelector('.fw-bold.text-primary');
        const quantityInput = item.querySelector('.quantity-input');
        
        if (priceElement && quantityInput) {
            const price = parseFloat(priceElement.textContent.replace('$', ''));
            const quantity = parseInt(quantityInput.value);
            total += price * quantity;
        }
    });
    
    // Update total displays
    const subtotalElement = document.querySelector('.subtotal');
    const totalElement = document.querySelector('.total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `$${total.toFixed(2)}`;
    }
    
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

// Checkout functionality
function initializeCheckout() {
    const checkoutForm = document.querySelector('.checkout-form');
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            placeOrder(this);
        });
    }
}

async function placeOrder(form) {
    const submitButton = form.querySelector('.checkout-btn');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Placing Order...';
    
    // Collect form data
    const formData = new FormData(form);
    const shippingAddress = {
        street: formData.get('street'),
        city: formData.get('city'),
        state: formData.get('state'),
        zipCode: formData.get('zipCode'),
        country: formData.get('country')
    };
    
    try {
        const response = await fetch('/orders/place', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ shippingAddress })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showNotification('Order placed successfully!', 'success');
            setTimeout(() => {
                window.location.href = '/orders';
            }, 1500);
        } else {
            showNotification(data.error || 'Failed to place order', 'error');
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    } catch (error) {
        console.error('Error placing order:', error);
        showNotification('Failed to place order', 'error');
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'info'} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification && notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function showNotifications() {
    // This can be used to show notifications from server-side redirects
    const urlParams = new URLSearchParams(window.location.search);
    const message = urlParams.get('message');
    const type = urlParams.get('type');
    
    if (message) {
        showNotification(decodeURIComponent(message), type || 'info');
        
        // Clean URL
        const url = new URL(window.location);
        url.searchParams.delete('message');
        url.searchParams.delete('type');
        window.history.replaceState({}, document.title, url);
    }
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.querySelector('form[action="/products"]');
    if (searchForm && searchForm.querySelector('input[name="search"]')) {
        const searchInput = searchForm.querySelector('input[name="search"]');
        
        // Add search suggestions (optional enhancement)
        searchInput.addEventListener('input', debounce(function() {
            // This could be enhanced with real-time search suggestions
        }, 300));
    }
});

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize Bootstrap components
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
});