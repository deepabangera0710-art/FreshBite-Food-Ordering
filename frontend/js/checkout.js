/**
 * FreshBite - Checkout & Order Processing Engine (checkout.js)
 * Handles address selection, delivery time, Indian payment methods (UPI/Card/COD), and simulated order placement.
 */

/**
 * Get user-scoped storage key for orders
 */
function getUserOrdersStorageKey() {
  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (!user || !user.email) return 'freshbite_orders_guest';
  return `freshbite_orders_${user.email.trim().toLowerCase()}`;
}

/**
 * Retrieve user order history from localStorage
 */
function getOrders() {
  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (!user) return [];

  const key = getUserOrdersStorageKey();
  try {
    let orders = JSON.parse(localStorage.getItem(key));
    if (!orders) {
      // Seed demo orders only for the demo account
      const cleanEmail = (user.email || '').toLowerCase();
      if (cleanEmail === 'alex.mercer@example.com' || cleanEmail === 'demo@freshbite.com') {
        orders = FRESHBITE_DATA.demoOrders;
        localStorage.setItem(key, JSON.stringify(orders));
      } else {
        orders = [];
        localStorage.setItem(key, JSON.stringify(orders));
      }
    }
    return orders;
  } catch (e) {
    return [];
  }
}

/**
 * Save a newly placed order to order history
 */
function saveOrderToHistory(order) {
  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (!user) return;

  const key = getUserOrdersStorageKey();
  const orders = getOrders();
  orders.unshift(order); // add to top
  localStorage.setItem(key, JSON.stringify(orders));
}

/**
 * Place a new simulated order
 */
function processCheckoutOrder(checkoutData) {
  const cart = getCart();
  if (!cart || cart.length === 0) {
    return { success: false, message: 'Your cart is empty.' };
  }

  const totals = getCartTotals();
  const orderId = `FB-${Math.floor(10000 + Math.random() * 90000)}`;
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const primaryRestaurant = cart[0].restaurantName || 'FreshBite Kitchen';
  const primaryRestaurantId = cart[0].restaurantId || 'res-1';

  const newOrder = {
    id: orderId,
    date: dateStr,
    restaurantName: primaryRestaurant,
    restaurantId: primaryRestaurantId,
    status: 'Preparing',
    items: cart.map(item => ({
      name: item.name,
      quantity: item.quantity,
      size: item.size,
      unitPrice: item.unitPrice,
      price: item.unitPrice * item.quantity
    })),
    subtotal: totals.subtotal,
    deliveryFee: totals.deliveryFee,
    taxes: totals.taxes,
    discount: totals.discount,
    total: totals.total,
    paymentMethod: checkoutData.paymentMethod || 'UPI (Google Pay)',
    deliveryTime: checkoutData.deliveryTime || 'ASAP (30-40 min)',
    deliveryAddress: checkoutData.address || 'Flat 402, Green Glen Layout, Bellandur, Bengaluru 560103'
  };

  saveOrderToHistory(newOrder);
  clearCart();

  return { success: true, order: newOrder };
}

/**
 * Render Order Confirmation Modal
 */
function showOrderSuccessModal(order) {
  let modalOverlay = document.getElementById('order-success-modal');
  if (!modalOverlay) {
    modalOverlay = document.createElement('div');
    modalOverlay.id = 'order-success-modal';
    modalOverlay.className = 'modal-overlay';
    document.body.appendChild(modalOverlay);
  }

  modalOverlay.innerHTML = `
    <div class="modal-card" style="text-align: center;">
      <div style="width: 64px; height: 64px; border-radius: 50%; background-color: var(--success-light); color: var(--success); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
        <span class="material-symbols-outlined icon-filled" style="font-size: 36px;">check_circle</span>
      </div>
      <h2 class="modal-title" style="font-size: 24px; margin-bottom: 8px;">Order Placed Successfully!</h2>
      <p style="color: var(--on-surface-variant); font-size: 14px; margin-bottom: 20px;">
        Your order <strong style="color: var(--primary);">#${order.id}</strong> has been received by <strong>${order.restaurantName}</strong>.
      </p>

      <!-- Live Order Tracker Stepper -->
      <div class="order-tracker" style="text-align: left; background-color: var(--surface-container-low); padding: 16px; border-radius: var(--radius-xl); margin-bottom: 20px;">
        <div class="tracker-step completed">
          <div class="tracker-icon-box"><span class="material-symbols-outlined text-[16px]">receipt</span></div>
          <div>
            <div style="font-weight: 700; font-size: 14px;">Order Confirmed</div>
            <div style="font-size: 12px; color: var(--on-surface-variant);">Order sent to kitchen</div>
          </div>
        </div>
        <div class="tracker-step active">
          <div class="tracker-icon-box"><span class="material-symbols-outlined text-[16px]">skillet</span></div>
          <div>
            <div style="font-weight: 700; font-size: 14px; color: var(--primary);">Kitchen Preparing Food</div>
            <div style="font-size: 12px; color: var(--on-surface-variant);">Estimated time: 25-35 mins</div>
          </div>
        </div>
        <div class="tracker-step">
          <div class="tracker-icon-box"><span class="material-symbols-outlined text-[16px]">two_wheeler</span></div>
          <div>
            <div style="font-weight: 600; font-size: 14px; color: var(--tertiary);">Out for Delivery</div>
            <div style="font-size: 12px; color: var(--on-surface-variant);">Delivery partner will pick up soon</div>
          </div>
        </div>
        <div class="tracker-step">
          <div class="tracker-icon-box"><span class="material-symbols-outlined text-[16px]">home</span></div>
          <div>
            <div style="font-weight: 600; font-size: 14px; color: var(--tertiary);">Delivered</div>
            <div style="font-size: 12px; color: var(--on-surface-variant);">${order.deliveryAddress}</div>
          </div>
        </div>
      </div>

      <!-- Order Summary Pill -->
      <div style="display: flex; justify-content: space-between; padding: 12px 16px; background-color: var(--surface); border-radius: var(--radius-lg); font-weight: 600; font-size: 14px; margin-bottom: 24px;">
        <span>Total Paid (${order.paymentMethod})</span>
        <span style="color: var(--primary); font-family: var(--font-heading); font-size: 16px; font-weight: 700;">${formatPrice(order.total)}</span>
      </div>

      <div style="display: flex; flex-direction: column; gap: 10px;">
        <a href="account.html" class="btn btn-primary btn-full">
          <span class="material-symbols-outlined">receipt_long</span> View in Order History
        </a>
        <a href="restaurants.html" class="btn btn-outline btn-full">
          Explore More Restaurants
        </a>
      </div>
    </div>
  `;

  modalOverlay.classList.add('open');
}
