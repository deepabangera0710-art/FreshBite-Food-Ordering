/**
 * FreshBite - Shared Global App Controller (app.js)
 * Handles Header, Navigation, Mobile Drawer, Bottom Navigation, Toast Alerts, and Helpers.
 */

// Initialize Application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initDrawer();
  initSearchInputs();
  updateGlobalBadges();
  syncDrawerUserProfile();
  setupImageFallbacks();
});

/**
 * Sync Drawer User Info from localStorage session
 */
function syncDrawerUserProfile() {
  const drawerName = document.getElementById('drawer-user-name');
  const drawerEmail = document.getElementById('drawer-user-email');
  const drawerAvatar = document.getElementById('drawer-avatar');
  const drawerAuthItem = document.getElementById('drawer-auth-item');

  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;

  if (user) {
    if (drawerName) drawerName.textContent = user.name || 'User';
    if (drawerEmail) drawerEmail.textContent = user.email || '';
    if (drawerAvatar) {
      const avatarUrl = user.avatar || (typeof getUserAvatar === 'function' ? getUserAvatar(user) : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'U')}&background=ff6b35&color=fff&size=120`);
      drawerAvatar.src = avatarUrl;
      drawerAvatar.alt = user.name || 'User Profile';
    }
    if (drawerAuthItem) {
      drawerAuthItem.innerHTML = `<a href="javascript:void(0)" onclick="handleGlobalLogout()"><span class="material-symbols-outlined">logout</span> Logout (${escapeHtml(user.name)})</a>`;
    }
  } else {
    if (drawerName) drawerName.textContent = 'Guest User';
    if (drawerEmail) drawerEmail.textContent = 'Sign in to access orders';
    if (drawerAvatar) {
      drawerAvatar.src = 'https://ui-avatars.com/api/?name=Guest&background=e2e8f8&color=151c27&size=120';
      drawerAvatar.alt = 'Guest User';
    }
    if (drawerAuthItem) {
      drawerAuthItem.innerHTML = `<a href="login.html"><span class="material-symbols-outlined">lock</span> Login / Register</a>`;
    }
  }
}

/**
 * Global helper to escape HTML characters
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Global helper for logout trigger from header/drawer
 */
function handleGlobalLogout() {
  if (typeof logoutUser === 'function') {
    logoutUser();
  } else {
    localStorage.removeItem('freshbite_current_user');
    window.location.href = 'login.html';
  }
}

/**
 * Helper to determine current active page filename from URL
 */
function getCurrentPage() {
  const path = window.location.pathname;
  if (!path || path === '/' || path.endsWith('/')) {
    return 'index.html';
  }
  const rawFile = path.split('/').pop() || 'index.html';
  // Strip query parameters and hash anchors if present
  const cleanFile = rawFile.split('?')[0].split('#')[0];
  return (cleanFile || 'index.html').toLowerCase();
}

/**
 * Helper to extract clean filename from an href attribute
 */
function getLinkFilename(href) {
  if (!href) return '';
  const cleanHref = href.split('?')[0].split('#')[0];
  const filename = cleanHref.split('/').pop();
  return (filename || 'index.html').toLowerCase();
}

/**
 * Update Header, Desktop Nav, Drawer, and Bottom Nav active states based on target or current page
 */
function updateActiveNavigation(targetPage) {
  const page = (targetPage || getCurrentPage()).toLowerCase();

  // Define active mapping across primary navigation targets:
  let desktopTarget = page;
  let bottomTarget = page;
  let drawerTarget = page;

  if (page === 'product.html') {
    desktopTarget = 'menu.html';
    bottomTarget = 'restaurants.html';
    drawerTarget = 'menu.html';
  } else if (page === 'checkout.html') {
    desktopTarget = 'cart.html';
    bottomTarget = 'cart.html';
    drawerTarget = 'cart.html';
  } else if (page === 'login.html') {
    desktopTarget = 'login.html';
    bottomTarget = 'account.html';
    drawerTarget = 'login.html';
  } else if (page === 'menu.html') {
    desktopTarget = 'menu.html';
    bottomTarget = 'restaurants.html';
    drawerTarget = 'menu.html';
  }

  // 1. Highlight Desktop Navigation Links & Right-Side Account Nav Link
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .header-right .nav-link, .header-right .account-nav-link');
  navLinks.forEach(link => {
    const target = getLinkFilename(link.getAttribute('href'));
    if (target === desktopTarget || (desktopTarget === 'account.html' && target === 'account.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 2. Highlight Mobile Bottom Navigation Items
  const bottomNavItems = document.querySelectorAll('.bottom-nav .bottom-nav-item');
  bottomNavItems.forEach(item => {
    const target = getLinkFilename(item.getAttribute('href'));
    if (target === bottomTarget) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // 3. Highlight Drawer Navigation Links
  const drawerLinks = document.querySelectorAll('.drawer-nav-item a');
  let drawerMatched = false;
  drawerLinks.forEach(link => {
    const target = getLinkFilename(link.getAttribute('href'));
    if (!drawerMatched && (target === drawerTarget || target === page)) {
      link.classList.add('active');
      drawerMatched = true;
    } else {
      link.classList.remove('active');
    }
  });

  // 4. Highlight Header Icon Action Buttons (Cart & Account)
  const headerCartBtn = document.querySelector('.header-right a[href*="cart.html"].header-icon-btn');
  if (headerCartBtn) {
    if (page === 'cart.html' || page === 'checkout.html') {
      headerCartBtn.classList.add('active');
    } else {
      headerCartBtn.classList.remove('active');
    }
  }

  const headerAccountBtn = document.getElementById('desktop-account-btn') || 
                           document.querySelector('.header-right a[href*="account.html"].header-icon-btn');
  if (headerAccountBtn) {
    if (page === 'account.html' || page === 'login.html') {
      headerAccountBtn.classList.add('active');
    } else {
      headerAccountBtn.classList.remove('active');
    }
  }
}

/**
 * Attach click handlers to immediately update the visual active state on click
 */
function attachNavClickHandlers() {
  const allNavElements = document.querySelectorAll(
    '.desktop-nav .nav-link, .bottom-nav .bottom-nav-item, .drawer-nav-item a, .header-right .header-icon-btn, .header-right .nav-link, .header-right .account-nav-link'
  );
  allNavElements.forEach(el => {
    el.addEventListener('click', function() {
      const href = this.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
        const targetPage = getLinkFilename(href);
        updateActiveNavigation(targetPage);
      }
    });
  });
}

/**
 * Initialize navigation active state and click handlers
 */
function initNavigation() {
  updateActiveNavigation();
  attachNavClickHandlers();
}

/**
 * Mobile Slide-over Drawer Open & Close Controller
 */
function initDrawer() {
  const toggleButtons = document.querySelectorAll('.menu-toggle-btn');
  const drawerBackdrop = document.querySelector('.drawer-backdrop');
  const closeBtn = document.querySelector('.drawer-close-btn');

  if (!drawerBackdrop) return;

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeDrawer();
    });
  }

  drawerBackdrop.addEventListener('click', (e) => {
    if (e.target === drawerBackdrop) {
      closeDrawer();
    }
  });
}

function openDrawer() {
  const drawer = document.querySelector('.drawer-backdrop');
  if (drawer) {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeDrawer() {
  const drawer = document.querySelector('.drawer-backdrop');
  if (drawer) {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/**
 * Search Bar Controller (Redirects to restaurants.html with search query)
 */
function initSearchInputs() {
  const searchInputs = document.querySelectorAll('.search-input');
  searchInputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = encodeURIComponent(input.value.trim());
        if (query) {
          window.location.href = `restaurants.html?search=${query}`;
        }
      }
    });
  });
}

/**
 * Update Cart & Wishlist Badge Counters Globally
 */
function updateGlobalBadges() {
  // Update Cart Item Count Badges
  const cartCount = typeof getCartCount === 'function' ? getCartCount() : 0;
  const cartBadges = document.querySelectorAll('.cart-badge');
  cartBadges.forEach(badge => {
    badge.textContent = cartCount;
    if (cartCount > 0) {
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  });

  // Update Floating Cart Bar if present on Menu page
  if (typeof updateFloatingCartBar === 'function') {
    updateFloatingCartBar();
  }
}

/**
 * Toast Notification Engine
 * @param {string} title - Heading of the alert
 * @param {string} message - Description message
 * @param {'success'|'error'|'info'} type - Type of toast
 */
function showToast(title, message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconName = type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info';

  toast.innerHTML = `
    <span class="material-symbols-outlined toast-icon">${iconName}</span>
    <div style="flex: 1;">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  // Auto-remove toast after 3.5 seconds
  setTimeout(() => {
    toast.classList.add('toast-hiding');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

/**
 * Helper to get URL query parameter by name
 */
function getParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

/**
 * Fallback handler for broken or offline image links
 */
function setupImageFallbacks() {
  const fallbackSvg = 'images/placeholder.svg';
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      this.src = fallbackSvg;
    });
  });
}
