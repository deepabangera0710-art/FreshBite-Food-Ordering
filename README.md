# FreshBite – Food Ordering Website

FreshBite is a modern, responsive, multi-page food ordering web application developed as part of the **Free Web Development Internship**. Built entirely with standard frontend technologies (HTML5, CSS3, and Vanilla JavaScript), FreshBite provides a comprehensive online food discovery, customization, cart management, checkout, and user account management experience with an authentic Indian culinary context, Indian Rupee (₹) pricing, simulated UPI/Card payment processing, and persistent state management using browser LocalStorage.

---

## 👨‍💻 Student & Internship Details

| Detail | Information |
|---|---|
| **Student Code** | DAS-EC-001 |
| **Task ID** | WD-EC-001 |
| **Industry** | Food & Restaurant |
| **Company** | Data Alcott Systems |
| **Internship Program** | Free Web Development Internship Online |
| **Task Reference** | [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/) |

---

## 🛠️ Technologies Used

- **HTML5**: Semantic markup, accessible elements, input validation attributes, and structured page layouts.
- **CSS3**: Custom design system using CSS variables/tokens, Flexbox, CSS Grid, animations, media queries, and glassmorphic elevations (No external CSS frameworks like Tailwind or Bootstrap).
- **Vanilla JavaScript (ES6+)**: Modular client-side architecture for data management, DOM manipulation, routing helpers, cart calculations, authentication session handling, and UI interactions.
- **Google Fonts**: Modern typography pairing featuring *Montserrat* (headings/branding) and *Inter* (body content/data displays).
- **Material Symbols Outlined**: Google icons for intuitive navigation, badges, buttons, and interactive indicators.
- **Browser LocalStorage**: Client-side persistence for shopping cart items, user authentication sessions, registered accounts, user-scoped order history, saved delivery addresses, and wishlist items.

---

## 🌟 Main Features

1. **Home Page**:
   - Hero banner with culinary imagery and dynamic call-to-action buttons.
   - Real-time search bar that filters restaurants by name or cuisine.
   - Interactive food category chips (Biryani, North Indian, South Indian, Pizza, Burgers, Thali, Desserts, Beverages, Healthy).
   - Top-rated restaurants showcase with ratings, delivery estimates, and promo badges.
   - Chef's signature trending dishes with instant one-click "Add +" to cart.

2. **Restaurant Listing & Search**:
   - Comprehensive multi-column grid displaying all partner restaurants.
   - Real-time search bar instantly filtering listings by keywords and cuisines.
   - Multi-criteria filter chips: **Pure Veg**, **Top Rated (4.5+)**, **Free Delivery**, and **Fast Delivery (< 30 min)**.
   - Sorting dropdown by **Rating: High to Low**, **Delivery Time**, **Price: Low to High**, and **Price: High to Low**.

3. **Restaurant Menu & Category Filtering**:
   - Rich restaurant header banner with ratings, review counts, delivery timings, fee details, and favorite bookmarking.
   - Category navigation tabs to browse specific sections of the menu.
   - Dedicated **Veg Only** toggle switch to immediately filter out non-vegetarian dishes.
   - Dish cards with images, dietary indicators, descriptions, pricing, and quantity stepper controls.
   - Floating dynamic bottom cart summary bar showing item count, total price, and a direct link to the cart.

4. **Food Product Details & Customization**:
   - Immersive high-resolution hero image header with favorite and share actions.
   - Dietary badges (Pure Veg / Non-Veg), prep time, calorie metrics, and allergen information.
   - Portion size variant selectors (**Regular**, **Medium**, **Large**) with dynamic price updates.
   - Extra add-on checkable options (e.g., Extra Cheese, Butter Naan, Mint Chutney, Gulab Jamun).
   - Special cooking instructions text area for kitchen customization notes.
   - Interactive quantity stepper, live price calculation, "Add to Cart", and instant "Buy Now" checkout action.
   - Related food recommendations carousel.

5. **Shopping Cart Management**:
   - Complete itemized list with dish images, variant details, add-ons, and cooking notes.
   - Synchronized quantity increment, decrement, and item deletion.
   - "Clear All" cart button with confirmation modal.
   - Interactive upsell recommendations slider allowing one-click meal completions.
   - Promo coupon code validator supporting active discount codes (`FRESH20` for 20% off, `WELCOME100` for ₹100 off, `FREESHIP` for free delivery).
   - Transparent bill breakdown including item subtotal, delivery fee, 5% food GST & restaurant packaging charges, and coupon discount.

6. **Checkout & Multi-Payment Simulation**:
   - 3-step checkout progress indicator (**Address** &rarr; **Payment** &rarr; **Review**).
   - Saved delivery address selector with an inline modal to add and save new delivery addresses.
   - Delivery timing options: **ASAP (30-40 min)** or **Standard Delivery**.
   - Multiple simulated payment methods:
     - **UPI Apps** (Google Pay, PhonePe, Paytm, BHIM with UPI ID validation)
     - **Credit / Debit Cards** (Card number, expiry, CVV formatting)
     - **Net Banking** (Major Indian banks)
     - **Cash on Delivery (COD)**
   - Order placement with animated success confirmation modal and simulated live order status tracking (#FB-XXXXX).

7. **User Account & Multi-User State Management**:
   - Dynamic user profile dashboard showing name, email, phone number, and customizable avatar.
   - Quick statistical metric cards for **Total Orders**, **Active Orders**, and **Favorites**.
   - **Order History**: User-scoped past orders with live status tracking modals and 1-click **Reorder** functionality.
   - **Saved Addresses**: Manage multiple delivery locations (Home, Office, Other) with default address tagging.
   - **My Wishlist & Favorites**: Saved dishes with quick "Add to Cart" transfer.
   - **Notification & Privacy Settings**: Toggle notification preferences.
   - **Profile Editor Modal**: Update name, email, and phone dynamically.

8. **Authentication & Session Lifecycle**:
   - Tabbed **Login** and **Register** interfaces with form validations and password visibility toggles.
   - One-click **"Use Demo Account (Alex Mercer)"** helper button for quick evaluator testing.
   - Clean session termination on **Logout**: thoroughly removes active session tokens and clears cached inputs.
   - Full multi-user isolation: logging in with different accounts isolates order history, saved addresses, and wishlist.
   - Form protection: Login and Register input fields start empty for every new session (`autocomplete="off"`).

9. **About Us Page**:
   - FreshBite brand mission, quality standards, and sourcing philosophy.
   - 4-bento grid highlighting hygiene, farm-fresh ingredients, express delivery, and chef curation.
   - Animated milestone statistics counters (500k+ meals delivered, 150+ restaurant partners, 99.4% on-time delivery).
   - Interactive customer testimonials carousel.

10. **Contact Us Page**:
    - 4-bento direct communication channels (WhatsApp, Phone, Email, Live Helpdesk).
    - Interactive contact message form with feedback toast alerts.
    - Interactive Frequently Asked Questions (FAQ) expandable accordion.
    - Office location and support operating hours.

11. **Responsive Design System**:
    - Complete responsiveness across Mobile (<768px), Tablet (768px - 1024px), and Desktop (1024px+).
    - Mobile slide-over drawer navigation menu.
    - Mobile glassmorphic bottom navigation bar with active icon states and live cart counter badge.

---

## 📑 Project Pages & File Mapping

The project contains 10 distinct, fully connected HTML pages located inside the `frontend/` directory:

| # | Page Title | File Name | Description |
|---|---|---|---|
| 1 | **Home** | [`frontend/index.html`](frontend/index.html) | Main discovery page featuring hero banner, live search, categories, top restaurants, and trending dishes. |
| 2 | **Restaurants** | [`frontend/restaurants.html`](frontend/restaurants.html) | Restaurant discovery page with live search, multi-filter chips, sorting options, and grid layout. |
| 3 | **Menu** | [`frontend/menu.html`](frontend/menu.html) | Restaurant menu page with category navigation tabs, Veg toggle switch, dish cards, and floating cart bar. |
| 4 | **Food Details** | [`frontend/product.html`](frontend/product.html) | Product details sheet with portion sizes, extra add-ons, special notes, live price calculation, and Buy Now. |
| 5 | **Shopping Cart** | [`frontend/cart.html`](frontend/cart.html) | Cart management page with quantity adjustments, promo coupons, bill breakdown, and upsells. |
| 6 | **Checkout** | [`frontend/checkout.html`](frontend/checkout.html) | 3-step checkout page with address selector, delivery timing, simulated payment options, and tracking modal. |
| 7 | **User Account** | [`frontend/account.html`](frontend/account.html) | Account dashboard with user profile, order history, live tracking, saved addresses, wishlist, and settings. |
| 8 | **Login & Register** | [`frontend/login.html`](frontend/login.html) | Authentication page with login/register tabs, password toggles, demo credentials button, and validation. |
| 9 | **About Us** | [`frontend/about.html`](frontend/about.html) | Brand story page with 4-bento mission grid, animated statistical counters, and customer reviews slider. |
| 10 | **Contact Us** | [`frontend/contact.html`](frontend/contact.html) | Contact page with communication channels, interactive message form, and expandable FAQ accordion. |

---

## 📁 Project Folder Structure

```
FreshBite/
│
├── frontend/                               # Main application source code
│   │
│   ├── index.html                          # 1. Home Page
│   ├── restaurants.html                    # 2. Restaurant Listing Page
│   ├── menu.html                           # 3. Restaurant Menu Page
│   ├── product.html                        # 4. Food Product Details Page
│   ├── cart.html                           # 5. Shopping Cart Page
│   ├── checkout.html                       # 6. Checkout Page
│   ├── account.html                        # 7. User Account Page
│   ├── login.html                          # 8. Login & Registration Page
│   ├── about.html                          # 9. About Us Page
│   ├── contact.html                        # 10. Contact Us Page
│   │
│   ├── css/
│   │   └── style.css                       # Complete Vanilla CSS Design System & Responsive Tokens
│   │
│   ├── images/
│   │   ├── logo.svg                        # Vector Brand Logo
│   │   └── placeholder.svg                 # SVG Food Placeholder
│   │
│   ├── js/
│   │   ├── data.js                         # Mock Database (Restaurants, Dishes, Categories, Coupons, Demo User)
│   │   ├── app.js                          # Shared Global Controller (Header, Drawer, Badges, Toasts, Routing)
│   │   ├── cart.js                         # Cart Engine (Item calculations, Coupon logic, LocalStorage sync)
│   │   ├── auth.js                         # Authentication & Profile Engine (Sessions, Login/Register, Wishlist)
│   │   └── checkout.js                     # Checkout & Order Engine (Validation, Payment simulation, Tracking)
│   │
│   └── README.md                           # Frontend directory reference documentation
│
├── stitch/                                 # Visual design reference specifications (from Google Stitch)
│   ├── 01_home/                            # Home screen design specs & screenshots
│   ├── 02_restaurant_listing/              # Restaurant listing design specs
│   ├── 03_restaurant_menu/                 # Menu page design specs
│   ├── 04_food_product_details/            # Product details design specs
│   ├── 05_shopping_cart/                   # Shopping cart design specs
│   ├── 06_checkout/                        # Checkout design specs
│   ├── 07_user_account/                    # User account design specs
│   ├── 08_login_register/                  # Authentication design specs
│   ├── 09_about_us/                        # About Us design specs
│   ├── 10_contact_us/                      # Contact Us design specs
│   └── freshbite_aesthetics/               # Core color palettes and typography tokens
│
└── README.md                               # Root project documentation & internship evaluation guide
```

---

## 🚀 How to Run the Project Locally

Because FreshBite is built using pure standard web technologies with no build steps, compilers, or server-side runtimes required, it runs directly in any modern web browser.

### Recommended: Using VS Code Live Server
1. Open the `FreshBite` project folder in **Visual Studio Code**.
2. If not already installed, install the **Live Server** extension (by *Ritwick Dey*) from the VS Code Extensions Marketplace.
3. In the file explorer sidebar, navigate to `frontend/index.html`.
4. Right-click `frontend/index.html` and select **"Open with Live Server"** (or click **"Go Live"** in the bottom status bar).
5. The web application will automatically open in your default browser at `http://127.0.0.1:5500/frontend/index.html`.

### Alternative: Direct Browser Execution
- Navigate to the `frontend/` folder in your computer's file explorer.
- Double-click `index.html` to open it in **Google Chrome**, **Microsoft Edge**, **Mozilla Firefox**, or **Safari**.

---

## 📱 Responsive Design & Cross-Device Support

FreshBite uses a responsive layout strategy built with custom CSS Media Queries, Flexbox, and CSS Grid:

- **Desktop (1024px and above)**:
  - Full desktop navigation with center links (`Home | Restaurants | Menu | About Us | Contact`) and right-side action buttons (Search, Cart with badge, and dedicated **User Account** link).
  - Multi-column layouts (4-column restaurant grid, 2-column cart and checkout layout, bento grids).
- **Tablet (768px – 1023px)**:
  - 2-column adaptive grids for food cards and restaurant listings.
  - Collapsible drawer navigation and optimized touch-friendly action targets.
- **Mobile (< 768px)**:
  - Single-column fluid viewports with touch-friendly spacing and tap targets (minimum 44px height).
  - Slide-over mobile navigation drawer accessible via the top-left hamburger menu.
  - Fixed glassmorphic bottom navigation bar (`Home`, `Restaurants`, `Cart`, `User Account`) with active indicator styling.
  - Sticky bottom action bars on product details (`product.html`), menu (`menu.html`), and checkout (`checkout.html`).

---

## 💡 Learning Outcomes

Through the development of the FreshBite project, the following core web development competencies were applied and mastered:

1. **Responsive Web Design**: Designing mobile-first, fluid grid layouts, flex containers, and breakpoint-specific styling without relying on heavy external CSS frameworks.
2. **HTML5 Semantic Structure**: Utilizing clean semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<details>`, `<summary>`) to ensure high accessibility and SEO readiness.
3. **CSS3 Architecture & Design Systems**: Creating a centralized CSS token system with CSS custom properties (variables) for consistent branding colors, elevation shadows, radius tokens, and micro-interactions.
4. **Vanilla JavaScript & DOM Manipulation**: Writing modular, vanilla JavaScript to dynamically render data, update the DOM, manage event listeners, filter datasets, and manipulate classes.
5. **State Management with LocalStorage**: Implementing persistent state across multiple standalone HTML pages for cart items, authentication session tokens, user-scoped order records, saved addresses, and wishlist bookmarks.
6. **Form Validation & User Feedback**: Building client-side form validation (email format, telephone patterns, password matching) combined with animated non-intrusive toast alert notifications.
7. **E-Commerce Shopping Cart Logic**: Handling dynamic quantity updates, variant pricing increments, addon additions, promotional coupon calculations, and bill totals.
8. **Multi-Page Web Architecture**: Establishing consistent global navigation, URL parameter passing (e.g., `menu.html?id=res-1`, `product.html?id=dish-2`), and redirect workflows.
9. **Git & Version Control**: Managing codebase changes, feature commits, and documentation structuring.
10. **Deployment Preparedness**: Structuring clean file paths and asset directories for deployment on static hosting platforms (GitHub Pages, Vercel, Netlify).

---

## ⚡ Challenges Overcome

During the implementation of FreshBite, several key technical challenges were identified and resolved:

1. **Cross-Page State Persistence in a Frontend-Only App**:
   - *Challenge*: Synchronizing shopping cart contents, active user sessions, and badge counters across 10 independent HTML pages without a backend database or Node.js server.
   - *Solution*: Developed lightweight storage modules (`cart.js`, `auth.js`) that read and write serialized JSON data to browser `localStorage` on every user action and update UI badges on DOM load.

2. **User-Scoped Multi-Account Data Isolation**:
   - *Challenge*: Ensuring that logging out of one account and logging into another does not display stale order history or previous user details.
   - *Solution*: Built scoped storage keys (e.g., `freshbite_orders_<email>`) and an explicit session purge routine in `logoutUser()` that removes session storage, resets form fields with `autocomplete="off"`, and isolates data per user.

3. **Dynamic Price Calculations with Modifiers & Coupons**:
   - *Challenge*: Accurately computing product totals when users select size variants, multiple extra add-ons, quantities, apply discount coupons, and calculate 5% food GST.
   - *Solution*: Centralized all calculation formulas in `cart.js` and `product.html` with explicit decimal precision handling (`formatPrice()` helper) to prevent floating-point rounding discrepancies.

4. **Pure Vanilla CSS Architecture**:
   - *Challenge*: Achieving a modern aesthetic matching Google Stitch design specifications without utilizing Tailwind CSS or Bootstrap.
   - *Solution*: Built a structured design system in `css/style.css` leveraging CSS variables, glassmorphic filters, and elevation tiers.

---

## 🔗 Project Links

- **GitHub Repository**:
  [Add GitHub repository URL here]

- **Live Website**:
  [Add live website URL here]

- **YouTube Demonstration**:
  [Add YouTube video URL here]

---

## 🎯 Conclusion

FreshBite delivers a complete, responsive, and aesthetically refined food ordering experience built from the ground up using pure HTML5, CSS3, and Vanilla JavaScript. By combining authentic Indian culinary context, comprehensive cart and checkout workflows, multi-user session management, and responsive layouts across all device sizes, the project fulfills all technical requirements for the **Free Web Development Internship (Data Alcott Systems)**.
