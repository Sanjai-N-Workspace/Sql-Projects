Zomato Clone - React Frontend Application

PROJECT OVERVIEW
================

This is a beginner-friendly Zomato Clone built with React and Vite. It demonstrates core React concepts like:
- Component-based architecture
- useState hook for state management
- React Router for navigation
- Tailwind CSS for styling
- Mock data instead of backend API

FEATURES
========

1. Home Page
   - Browse all restaurants
   - Search restaurants by name
   - Filter by cuisine type
   - View restaurant cards with ratings and delivery info

2. Restaurant Details Page
   - View restaurant information
   - Browse menu organized by categories
   - Add items to cart
   - See real-time notifications

3. Shopping Cart
   - View all cart items
   - Increase/decrease quantities
   - Remove items
   - View order summary with calculations
   - Tax and delivery charges

4. User Interface
   - Responsive design (mobile, tablet, desktop)
   - Header with navigation and cart counter
   - Footer with links
   - Smooth hover effects and transitions

PROJECT STRUCTURE
=================

project/
├── src/
│   ├── components/
│   │   ├── Header.jsx         # Navigation header with cart badge
│   │   ├── Footer.jsx         # Footer with links
│   │   ├── RestaurantCard.jsx # Restaurant card display
│   │   └── SearchBar.jsx      # Search and filter component
│   ├── pages/
│   │   ├── Home.jsx           # Home page with restaurant listing
│   │   ├── RestaurantDetails.jsx # Individual restaurant page
│   │   └── Cart.jsx           # Shopping cart page
│   ├── data/
│   │   └── mockData.js        # Mock restaurants and menu data
│   ├── App.jsx                # Main app with routing
│   ├── main.jsx               # React entry point
│   └── index.css              # Tailwind CSS styles
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
└── README.md                  # This file

GETTING STARTED
===============

1. INSTALLATION
   Navigate to the project folder and run:
   
   npm install

   This will install all required dependencies:
   - React
   - React Router DOM
   - Tailwind CSS
   - Vite

2. RUNNING THE APPLICATION
   Start the development server:
   
   npm run dev

   The application will automatically open at http://localhost:3000

3. BUILDING FOR PRODUCTION
   Create an optimized build:
   
   npm run build

   This generates the production files in the 'dist' folder.

4. PREVIEW PRODUCTION BUILD
   Preview the production build locally:
   
   npm run preview

HOW TO USE THE APPLICATION
============================

1. EXPLORE RESTAURANTS
   - On the home page, see all available restaurants in a grid
   - Each card shows restaurant name, rating, delivery time, and location

2. SEARCH & FILTER
   - Use the search box to find restaurants by name
   - Use the dropdown to filter by cuisine type
   - Results update in real-time

3. VIEW RESTAURANT MENU
   - Click on any restaurant card to view its menu
   - Menu items are organized by category
   - See prices for each item

4. ADD TO CART
   - Click the "Add" button on any menu item
   - See a confirmation notification
   - Item is added to your cart

5. MANAGE CART
   - Click the cart button in the header to view your cart
   - See how many items are in your cart (badge on button)
   - Adjust quantities using + and - buttons
   - Remove items if needed
   - View order summary with total, tax, and delivery charges

CUSTOMIZATION GUIDE
====================

1. ADD MORE RESTAURANTS
   Edit src/data/mockData.js and add new restaurant objects:
   
   {
     id: 7,
     name: 'Restaurant Name',
     image: 'image-url',
     rating: 4.5,
     cuisine: 'Cuisine Type',
     deliveryTime: 30,
     deliveryCharge: 40,
     location: 'Location Name',
     description: 'Description',
     menu: [
       { id: 1, name: 'Dish Name', price: 200, category: 'Category' }
     ]
   }

2. MODIFY COLORS
   Edit tailwind.config.js to change theme colors:
   
   colors: {
     zomato: {
       red: '#YOUR_COLOR',
       dark: '#YOUR_COLOR',
       light: '#YOUR_COLOR'
     }
   }

3. UPDATE DELIVERY CHARGES
   Edit src/pages/Cart.jsx:
   - Change deliveryCharge value
   - Update tax calculation percentage

4. CUSTOMIZE STYLING
   - Edit src/index.css for global styles
   - Use Tailwind CSS classes in components
   - Modify hover effects and animations

UNDERSTANDING THE CODE
======================

STATE MANAGEMENT:
App.jsx manages:
- cartItems: array of items in cart
- addToCart(): adds or increases quantity
- removeFromCart(): removes item
- updateQuantity(): updates item quantity

ROUTING:
React Router handles 3 main routes:
- /: Home page
- /restaurant/:id: Restaurant detail page
- /cart: Shopping cart page

COMPONENT FLOW:
App.jsx (Router)
├── Header (displays cart count, navigation)
├── Routes (pages based on URL)
│   ├── Home (shows restaurants, uses SearchBar and RestaurantCard)
│   ├── RestaurantDetails (shows menu, pass addToCart)
│   └── Cart (shows items, pass removeFromCart and updateQuantity)
└── Footer (displays links)

TROUBLESHOOTING
===============

1. Port 3000 already in use:
   Change port in vite.config.js:
   server: { port: 3001 }

2. Images not loading:
   Check internet connection (uses Unsplash URLs)
   Replace with local image paths if needed

3. Styling not applied:
   Run: npm install
   Ensure Tailwind CSS is installed

4. Application not starting:
   Delete node_modules folder
   Run: npm install
   Run: npm run dev

LEARNING OUTCOMES
=================

After working with this project, you'll understand:
- React functional components
- React hooks (useState, useMemo)
- React Router setup and navigation
- Component props and state management
- Conditional rendering
- List rendering with .map()
- Event handling
- Tailwind CSS utility classes
- Vite as a build tool

NEXT STEPS (Advanced)
====================

To upgrade this project further:
1. Add user authentication
2. Connect to a real backend API
3. Add payment integration
4. Implement user reviews and ratings
5. Add favorites functionality
6. Use Context API for state management
7. Add animations and transitions
8. Deploy to Vercel or Netlify

NOTES
=====

- This is a frontend-only application using mock data
- No actual payments or orders are processed
- Images are fetched from Unsplash (requires internet)
- All data is temporary and stored in component state only

For any questions or improvements, feel free to modify the code and experiment!

Happy coding!
