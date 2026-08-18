/**
 * FreshBite - Shopping Cart Manager (cart.js)
 * Manages cart state in localStorage, calculations in INR (₹), quantity adjustments, and coupon promotions.
 */

const CART_STORAGE_KEY = 'freshbite_cart';
const COUPON_STORAGE_KEY = 'freshbite_applied_coupon';

/**
 * Retrieve current cart from localStorage
 * @returns {Array} Array of cart items
 */
function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading cart from localStorage', e);
    return [];
  }
}

/**
 * Save cart state to localStorage and trigger badge updates
 * @param {Array} cart 
 */
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  if (typeof updateGlobalBadges === 'function') {
    updateGlobalBadges();
  }
}

/**
 * Add a dish with customizations to cart
 */
function addToCart(dish, selectedSize = null, selectedAddOns = [], specialInstructions = '', quantity = 1) {
  const cart = getCart();

  // Calculate unit price based on size multiplier and add-on costs
  let unitPrice = dish.price;
  let sizeLabel = 'Regular';

  if (selectedSize) {
    if (selectedSize.extra) unitPrice += selectedSize.extra;
    sizeLabel = selectedSize.label;
  }

  let addOnsTotal = 0;
  if (Array.isArray(selectedAddOns)) {
    selectedAddOns.forEach(addon => {
      addOnsTotal += Number(addon.price) || 0;
    });
  }
  unitPrice += addOnsTotal;

  // Generate unique item key for combinations of size & add-ons
  const addOnIds = selectedAddOns.map(a => a.name).sort().join('|');
  const cartItemId = `${dish.id}-${sizeLabel}-${addOnIds}`;

  const existingIndex = cart.findIndex(item => item.cartItemId === cartItemId);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      cartItemId: cartItemId,
      dishId: dish.id,
      name: dish.name,
      restaurantId: dish.restaurantId,
      restaurantName: dish.restaurantName,
      unitPrice: unitPrice,
      basePrice: dish.price,
      quantity: quantity,
      size: sizeLabel,
      addOns: selectedAddOns,
      specialInstructions: specialInstructions,
      image: dish.image,
      isVeg: dish.isVeg
    });
  }

  saveCart(cart);
  if (typeof showToast === 'function') {
    showToast('Added to Cart!', `${dish.name} (${quantity}x) added to your order.`, 'success');
  }
}

/**
 * Update item quantity (+1 or -1)
 */
function updateQuantity(cartItemId, delta) {
  let cart = getCart();
  const index = cart.findIndex(item => item.cartItemId === cartItemId);

  if (index > -1) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      const removedName = cart[index].name;
      cart.splice(index, 1);
      if (typeof showToast === 'function') {
        showToast('Item Removed', `${removedName} was removed from your cart.`, 'info');
      }
    }
    saveCart(cart);
  }
}

/**
 * Remove an item completely from cart
 */
function removeFromCart(cartItemId) {
  let cart = getCart();
  const item = cart.find(i => i.cartItemId === cartItemId);
  cart = cart.filter(i => i.cartItemId !== cartItemId);
  saveCart(cart);
  if (item && typeof showToast === 'function') {
    showToast('Item Removed', `${item.name} removed from cart.`, 'info');
  }
}

/**
 * Clear entire cart
 */
function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY);
  localStorage.removeItem(COUPON_STORAGE_KEY);
  saveCart([]);
}

/**
 * Get total quantity count of items in cart
 */
function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.quantity || 1), 0);
}

/**
 * Calculate cart financial totals (Subtotal, Delivery, Taxes, Discount, Final Total)
 */
function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

  // Delivery Fee: ₹35 base unless subtotal is 0 or coupon applied or free restaurant delivery
  let deliveryFee = subtotal > 0 ? 35 : 0;
  
  // Tax (5% GST on food services)
  const taxes = subtotal > 0 ? Math.round(subtotal * 0.05) : 0;

  // Coupon Discount
  let discount = 0;
  const appliedCoupon = getAppliedCoupon();

  if (appliedCoupon && subtotal >= (appliedCoupon.minOrder || 0)) {
    if (appliedCoupon.freeDelivery) {
      discount += deliveryFee;
      deliveryFee = 0;
    } else if (appliedCoupon.discountPercent) {
      const calculatedDiscount = (subtotal * appliedCoupon.discountPercent) / 100;
      discount = Math.min(calculatedDiscount, appliedCoupon.maxDiscount || calculatedDiscount);
    } else if (appliedCoupon.flatDiscount) {
      discount = Math.min(appliedCoupon.flatDiscount, subtotal);
    }
  }

  const finalTotal = Math.max(0, subtotal + deliveryFee + taxes - discount);

  return {
    subtotal: subtotal,
    deliveryFee: deliveryFee,
    taxes: taxes,
    discount: discount,
    total: finalTotal,
    appliedCoupon: appliedCoupon
  };
}

/**
 * Apply a promotional coupon code
 */
function applyCoupon(couponCode) {
  if (!couponCode) return { success: false, message: 'Please enter a coupon code' };
  
  const code = couponCode.trim().toUpperCase();
  const coupon = FRESHBITE_DATA.coupons.find(c => c.code === code);

  if (!coupon) {
    return { success: false, message: 'Invalid coupon code. Try FRESH20 or WELCOME100.' };
  }

  const totals = getCartTotals();
  if (totals.subtotal < coupon.minOrder) {
    return { success: false, message: `Minimum order amount of ₹${coupon.minOrder} required for ${coupon.code}.` };
  }

  localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon));
  saveCart(getCart()); // trigger UI refresh

  return { success: true, message: `Coupon ${coupon.code} applied successfully!`, coupon };
}

/**
 * Remove applied coupon
 */
function removeCoupon() {
  localStorage.removeItem(COUPON_STORAGE_KEY);
  saveCart(getCart());
}

/**
 * Get currently applied coupon object or null
 */
function getAppliedCoupon() {
  try {
    const raw = localStorage.getItem(COUPON_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
