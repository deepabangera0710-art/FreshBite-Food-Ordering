/**
 * FreshBite - Authentication & User Profile Manager (auth.js)
 * Manages simulated authentication, user session, registration, profile updates, addresses, and wishlist.
 */

const USER_SESSION_KEY = 'freshbite_current_user';
const USERS_DB_KEY = 'freshbite_registered_users';

/**
 * Helper to get or initialize registered users database from localStorage
 * @returns {Array} Array of user records
 */
function getRegisteredUsers() {
  try {
    let users = JSON.parse(localStorage.getItem(USERS_DB_KEY));
    if (!users || !Array.isArray(users)) {
      // Seed initial demo account in DB (no password stored in storage)
      const demoAccount = { ...FRESHBITE_DATA.defaultUser };
      delete demoAccount.password;
      users = [demoAccount];
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
    }
    return users;
  } catch (e) {
    const demoAccount = { ...FRESHBITE_DATA.defaultUser };
    delete demoAccount.password;
    return [demoAccount];
  }
}

/**
 * Save registered users list to localStorage (guaranteed no passwords)
 * @param {Array} users 
 */
function saveRegisteredUsers(users) {
  const sanitized = users.map(u => {
    const copy = { ...u };
    delete copy.password;
    return copy;
  });
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(sanitized));
}

/**
 * Helper to get a reliable avatar URL for any user
 * @param {Object} user 
 * @returns {string} Image URL
 */
function getUserAvatar(user) {
  if (user && user.avatar) return user.avatar;
  if (user && user.name) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=ff6b35&color=fff&size=200`;
  }
  return 'https://ui-avatars.com/api/?name=User&background=ff6b35&color=fff&size=200';
}

/**
 * Get currently authenticated user from session.
 * Returns null if no user is actively logged in.
 * @returns {Object|null}
 */
function getCurrentUser() {
  try {
    const raw = localStorage.getItem(USER_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

/**
 * Check if a user is currently authenticated
 * @returns {boolean}
 */
function isLoggedIn() {
  return getCurrentUser() !== null;
}

/**
 * Save current user profile to session and sync with registered users database
 * @param {Object|null} user 
 */
function saveCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(USER_SESSION_KEY);
    return;
  }
  const sessionCopy = { ...user };
  delete sessionCopy.password; // Never store password in active session object
  localStorage.setItem(USER_SESSION_KEY, JSON.stringify(sessionCopy));

  // Sync profile changes to persistent users database
  const users = getRegisteredUsers();
  const index = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
  if (index > -1) {
    users[index] = { ...users[index], ...sessionCopy };
    saveRegisteredUsers(users);
  }
}

/**
 * Simulate User Login
 * @param {string} email 
 * @param {string} password 
 * @returns {Object} { success: boolean, message: string, user?: Object }
 */
function loginUser(email, password) {
  if (!email || !password) {
    return { success: false, message: 'Please provide both email and password.' };
  }

  const cleanEmail = email.trim().toLowerCase();
  const users = getRegisteredUsers();
  const existingUser = users.find(u => u.email.toLowerCase() === cleanEmail);

  if (existingUser) {
    const sessionUser = { ...existingUser };
    delete sessionUser.password;
    saveCurrentUser(sessionUser);
    if (typeof syncDrawerUserProfile === 'function') syncDrawerUserProfile();
    return { success: true, message: `Welcome back, ${sessionUser.name}!`, user: sessionUser };
  }

  // Demo user login fallback
  if (cleanEmail === 'alex.mercer@example.com' || cleanEmail === 'demo@freshbite.com') {
    const demoUser = { ...FRESHBITE_DATA.defaultUser };
    delete demoUser.password;
    saveCurrentUser(demoUser);
    if (typeof syncDrawerUserProfile === 'function') syncDrawerUserProfile();
    return { success: true, message: `Welcome back, ${demoUser.name}!`, user: demoUser };
  }

  // Dynamic login for new email during demo/testing
  const namePart = email.split('@')[0];
  const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
  const newUser = {
    name: formattedName,
    email: cleanEmail,
    phone: '+91 98765 43210',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formattedName)}&background=ff6b35&color=fff&size=200`,
    savedAddresses: [],
    wishlist: []
  };

  users.push(newUser);
  saveRegisteredUsers(users);
  saveCurrentUser(newUser);
  if (typeof syncDrawerUserProfile === 'function') syncDrawerUserProfile();

  return { success: true, message: `Welcome, ${newUser.name}!`, user: newUser };
}

/**
 * Simulate User Registration
 * @param {Object} userData 
 * @returns {Object} { success: boolean, message: string, user?: Object }
 */
function registerUser(userData) {
  const { name, email, phone, password } = userData;
  if (!name || !email || !password) {
    return { success: false, message: 'Please fill in all required fields.' };
  }

  const cleanEmail = email.trim().toLowerCase();
  const users = getRegisteredUsers();

  if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
    return { success: false, message: 'An account with this email already exists. Please log in.' };
  }

  const cleanName = name.trim();
  const newUser = {
    name: cleanName,
    email: cleanEmail,
    phone: phone ? phone.trim() : '+91 98765 43210',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(cleanName)}&background=ff6b35&color=fff&size=200`,
    savedAddresses: [
      {
        id: `addr-${Date.now()}`,
        label: 'Home',
        line1: 'Flat 101, Sunshine Residency',
        line2: 'Koramangala 4th Block',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560034',
        phone: phone ? phone.trim() : '+91 98765 43210',
        isDefault: true
      }
    ],
    wishlist: []
  };

  users.push(newUser);
  saveRegisteredUsers(users);
  saveCurrentUser(newUser);
  if (typeof syncDrawerUserProfile === 'function') syncDrawerUserProfile();

  return { success: true, message: `Account created successfully! Welcome to FreshBite, ${newUser.name}.`, user: newUser };
}

/**
 * Logout User - completely clears active login/session data and profile cache
 */
function logoutUser() {
  localStorage.removeItem(USER_SESSION_KEY);
  try {
    sessionStorage.clear();
  } catch (e) {}

  if (typeof syncDrawerUserProfile === 'function') {
    syncDrawerUserProfile();
  }
  if (typeof showToast === 'function') {
    showToast('Logged Out', 'You have been successfully logged out.', 'info');
  }
  setTimeout(() => {
    window.location.replace('login.html');
  }, 350);
}

/**
 * Update User Profile Information
 * @param {Object} updatedData 
 * @returns {Object}
 */
function updateProfile(updatedData) {
  const user = getCurrentUser();
  if (!user) return { success: false, message: 'No active user session found.' };

  const merged = { ...user, ...updatedData };
  saveCurrentUser(merged);
  if (typeof syncDrawerUserProfile === 'function') syncDrawerUserProfile();
  return { success: true, message: 'Profile updated successfully!', user: merged };
}

/**
 * Wishlist Toggle & Checkers
 */
function isWishlisted(dishId) {
  const user = getCurrentUser();
  if (!user || !Array.isArray(user.wishlist)) return false;
  return user.wishlist.includes(dishId);
}

function toggleWishlist(dishId) {
  const user = getCurrentUser();
  if (!user) {
    if (typeof showToast === 'function') {
      showToast('Please Sign In', 'Please log in to save items to your wishlist.', 'info');
    }
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 600);
    return false;
  }

  if (!Array.isArray(user.wishlist)) user.wishlist = [];
  const index = user.wishlist.indexOf(dishId);
  let isAdded = false;

  if (index > -1) {
    user.wishlist.splice(index, 1);
    isAdded = false;
  } else {
    user.wishlist.push(dishId);
    isAdded = true;
  }

  saveCurrentUser(user);

  // Find dish name if possible
  const dish = (typeof FRESHBITE_DATA !== 'undefined' && FRESHBITE_DATA.dishes) 
    ? FRESHBITE_DATA.dishes.find(d => d.id === dishId) 
    : null;
  const dishName = dish ? dish.name : 'Item';

  if (typeof showToast === 'function') {
    if (isAdded) {
      showToast('Saved to Favorites', `${dishName} added to your wishlist.`, 'success');
    } else {
      showToast('Removed from Favorites', `${dishName} removed from your wishlist.`, 'info');
    }
  }

  return isAdded;
}
