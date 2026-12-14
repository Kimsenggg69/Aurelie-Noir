# Aurelie Noir

    A handcrafted, zero-dependency café showcase and interactive drink ordering web app built with vanilla HTML,
    CSS, and JavaScript.

    ## Features

    - **Interactive Signature Showcase** — Full-bleed hero carousel highlighting six signature drinks (*Fraise
    Velours, Cassis Minuit, Matcha Soie, Mangue Dorée, Pêche Rose, Cacao Nuit*) with dynamic color palettes,
    layered floating vessels, animated splashes and garnishes, swipe/keyboard navigation, and a motion-pause
    toggle (`prefers-reduced-motion` aware).
    - **Searchable & Filterable Menu** — Browse 19 drinks across five categories (*Signature, Coffee, Tea,
    Sparkling, Hot & Cozy*) with live name/ingredient search, dietary and temperature filters (*Dairy-free,
    Vegan, Caffeine-free, Hot, Iced, Saved*), favorites, and expandable tasting notes.
    - **Drink Customization Studio** — Interactive modal and mobile bottom-sheet builder supporting cup sizes,
    temperature, ice level, sweetness slider, milk alternatives, up to 3 add-ons, special notes, live price
    updates, and fly-to-cart animations.
    - **Cart & Demo Checkout Flow** — Persistent `localStorage` cart with quantity controls, item editing and
    duplication, undo-on-remove notifications, demo promo codes (`WELCOME10`), Cambodia-time (`UTC+7`) pickup
    slot scheduling, delivery details, and order history with one-click reordering.
    - **Responsive & Accessible** — Built with keyboard focus trapping, `aria-live` status announcements,
    mobile-friendly drawers, and an interactive device preview (`preview.html`).

    ## Project Structure

    ```text
    .
    ├── index.html          # Main application markup
    ├── preview.html        # Built-in phone/tablet/desktop viewport preview
    ├── style.css           # Core layout, typography, hero & section styles
    ├── menu.css            # Menu grid, filters, and card interactions
    ├── order.css           # Customization studio, cart, and checkout styles
    ├── app.js              # Drink catalog, hero carousel, and scroll animations
    ├── menu.js             # Menu pagination, category tabs, and UI icons
    ├── order-data.js       # Sizes, milks, add-ons, promos, and store hours
    ├── order-pricing.js    # Item and cart total calculations
    ├── order-store.js      # localStorage state persistence & cross-tab sync
    ├── order-api.js        # Mock order submission API (demo)
    ├── order-ui.js         # Customization studio, cart, checkout, and history UI
    └── assets/             # Drink photography, hero layers, and ingredient garnishes
    ```

    ## Running Locally

    No build step or package installation is required.

    1. Clone the repository:
       ```bash
       git clone https://github.com/Kimsenggg69/Aurelie-Noir.git
       cd Aurelie-Noir
       ```
    2. Open `index.html` directly in your browser, or serve the folder with any static server (e.g., VS Code
    Live Server or `npx serve .`).

    ## Demo Notes

    - Checkout, taxes, fees, and payment options are simulated client-side (`order-api.js`).
    - Use promo code **`WELCOME10`** in the cart for a 10% demo discount.
