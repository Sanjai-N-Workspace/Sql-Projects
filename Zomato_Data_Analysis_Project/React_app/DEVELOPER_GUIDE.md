DEVELOPER GUIDE - ZOMATO CLONE
==============================

This guide helps you understand and modify the application.

CODE STRUCTURE WALKTHROUGH:
==========================

App.jsx - The Root Component
---------------------------
This is the main file that:
1. Sets up React Router for navigation
2. Manages cart state (cartItems, addToCart, removeFromCart, updateQuantity)
3. Renders Header, Footer, and page content
4. Passes functions to child components

Key Concepts:
- useState: Manages cartItems state
- BrowserRouter: Enables routing
- Routes: Maps URLs to components

Main.jsx - Entry Point
---------------------
This file:
1. Imports React and ReactDOM
2. Finds the root HTML element
3. Renders the App component
4. Loads Tailwind CSS styles

Think of it as the bridge between HTML and React.

Component Files:
===============

Header Component (src/components/Header.jsx)
When viewing any page, the Header shows:
- Zomato logo (clickable link to home)
- Navigation links
- Cart button with item count badge

Key Features:
- Use Link from react-router-dom to navigate without page reload
- Show/hide cart count based on cartItems.length
- Responsive design using Tailwind

Learn from This:
- How to pass and use props (cartCount)
- How to use conditional rendering (show count only if > 0)
- How to use React Router

Footer Component (src/components/Footer.jsx)
Shows company links organized in columns.

Learn from This:
- How to structure flex layouts
- How to use Tailwind CSS grid
- How to create footers

RestaurantCard Component (src/components/RestaurantCard.jsx)
Displays a single restaurant as a clickable card.

Key Features:
- Image with relative positioning
- Rating badge overlay
- Restaurant info below image
- Link to restaurant details page

Learn from This:
- How to position elements absolutely
- How to create card layouts
- How to use hover effects
- How to pass restaurant data via props
- How to create clickable links in React

SearchBar Component (src/components/SearchBar.jsx)
Provides search input and cuisine filter dropdown.

Key Features:
- Text input for searching
- Select dropdown for cuisine filter
- Event handlers for both inputs
- Dynamic options from cuisines array

Learn from This:
- How to handle input change events
- How to use select dropdowns
- How to pass handler functions as props
- How to handle form inputs

Page Files:
===========

Home.jsx (src/pages/Home.jsx)
The main landing page showing all restaurants.

What it does:
1. Imports restaurants from mockData.js
2. Manages search term and cuisine filter state
3. Extracts all unique cuisines from restaurants
4. Filters restaurants based on search and cuisine
5. Displays filtered results in a grid

Key Learning Points:
- useMemo: For expensive calculations (filtering)
- useState: For input values
- Array methods: filter(), map(), includes()
- Conditional rendering: Show message if no results
- Grid layout: Responsive 3-column on desktop

How Filtering Works:
1. User types in search box → searchTerm state updates
2. User selects cuisine → selectedCuisine state updates
3. useMemo recalculates filtered restaurants
4. Component re-renders with new results

RestaurantDetails.jsx (src/pages/RestaurantDetails.jsx)
Shows menu for a specific restaurant.

What it does:
1. Gets restaurant ID from URL params
2. Finds restaurant in mockData by ID
3. Extracts unique categories from menu
4. Displays menu organized by categories
5. Shows restaurant info sidebar

Key Learning Points:
- useParams: Get data from URL (/:id)
- Array methods: find(), map()
- Set: Remove duplicates from categories
- Notifications: Temporary success messages
- Layout: Main content + sidebar pattern

How Adding to Cart Works:
1. User clicks "Add" on menu item
2. handleAddToCart is called with item
3. Item is passed to parent's addToCart function
4. Notification shows for 2 seconds
5. Parent state updates, page reflects change

Cart.jsx (src/pages/Cart.jsx)
Shows shopping cart with order summary.

What it does:
1. Shows all items in cart
2. Allows quantity adjustment
3. Shows/hides order summary
4. Calculates subtotal, tax, delivery charge, total
5. Shows empty cart message if no items

Key Learning Points:
- Conditional rendering: If cartItems empty
- Complex calculations: Tax and totals
- Array operations: map() for displaying items
- Math functions: round() for proper currency
- Responsive grid: 2-column layout on desktop

How Quantities Work:
- Minus button → decreases quantity
- Plus button → increases quantity
- When quantity reaches 0 → item removed automatically

mockData.js - Your Data Source:
==============================

Structure:
restaurants = [
  {
    id: unique number,
    name: restaurant name,
    image: URL to image,
    rating: number 0-5,
    cuisine: string with cuisines,
    deliveryTime: minutes as number,
    deliveryCharge: amount as number,
    location: string,
    description: string,
    menu: [
      {
        id: unique number,
        name: item name,
        price: amount as number,
        category: string
      }
    ]
  }
]

Why it matters:
- This is your application's database
- All data comes from this file
- Easy to modify without touching React code
- Perfect for testing changes

COMMON MODIFICATIONS:
====================

1. Add a New Restaurant
   In src/data/mockData.js:
   - Copy an existing restaurant object
   - Change the id (use next number)
   - Update all fields with your data
   - Add menu items
   - Save and refresh browser

2. Add New Menu Categories
   Example: You want "Drinks" category
   - Add items with category: 'Drinks'
   - They'll automatically appear as new section

3. Change Delivery Time for All Restaurants
   In src/pages/Home.jsx:
   - Find where restaurant cards display
   - Modify {restaurant.deliveryTime}

4. Modify Cart Tax Calculation
   In src/pages/Cart.jsx:
   - Find: const tax = Math.round(subtotal * 0.05)
   - Change 0.05 to different percentage
   - 0.05 = 5%, 0.10 = 10%, etc.

5. Change Delivery Charge
   In src/pages/Cart.jsx:
   - Find: const deliveryCharge = 50
   - Change 50 to your desired amount

6. Style Changes
   In src/index.css:
   - Add or modify CSS rules
   - Classes are available throughout app

   In tailwind.config.js:
   - Customize Tailwind theme
   - Change colors, fonts, spacing

UNDERSTANDING DATA FLOW:
=======================

Data Flow in This App:
1. Data lives in mockData.js
2. Components import this data
3. Components render the data
4. User interacts with components
5. State updates based on interaction
6. Components re-render

Example: Adding Item to Cart
1. User sees menu in RestaurantDetails.jsx
2. Menu comes from mockData.js
3. User clicks "Add" button
4. handleAddToCart called with item
5. Item passed to parent's addToCart
6. App.jsx cartItems state updates
7. Header re-renders showing new count
8. Cart page shows new item

USING REACT DEVELOPER TOOLS:
============================

To debug React code:
1. Install React Developer Tools browser extension
2. Open DevTools (F12)
3. Go to Components tab
4. See component tree
5. Click components to see props and state
6. Modify state to test changes

Helpful for:
- Understanding component hierarchy
- Checking prop values
- Verifying state updates
- Testing changes without coding

UNDERSTANDING TAILWIND CSS:
==========================

How Classes Work in This App:

Grid Layout:
- grid: Creates grid container
- grid-cols-1: 1 column on mobile
- md:grid-cols-2: 2 columns on tablet
- lg:grid-cols-3: 3 columns on desktop

Spacing:
- p-4: Padding 1rem (all sides)
- px-4: Padding left and right
- py-4: Padding top and bottom
- mb-6: Margin bottom 1.5rem
- gap-4: Gap between grid items

Colors:
- text-gray-800: Text color
- bg-red-500: Background color
- border-gray-300: Border color
- hover:bg-red-600: Hover state

Text:
- text-lg: Font size large
- font-bold: Bold text
- font-medium: Medium weight
- text-center: Center align

Responsive:
- md: Medium screens (tablet)
- lg: Large screens (desktop)
- hidden md:flex: Hidden on mobile, flex on tablet+

PERFORMANCE OPTIMIZATION:
========================

Current Optimizations:
1. useMemo: Prevents unnecessary recalculations
2. Functional components: Lightweight
3. Tailwind: Pure CSS, no runtime overhead
4. Mock data: No API calls

You Can Add:
1. React.memo: Prevent unnecessary re-renders
2. useCallback: Optimize function passed to components
3. Code splitting: Load pages on demand
4. Image optimization: Use next/image or similar

TESTING YOUR CHANGES:
====================

After making changes:
1. Save the file
2. Browser auto-refreshes (Vite feature)
3. Check the result
4. Use DevTools to debug if needed

If something breaks:
1. Check browser console for errors
2. Check VS Code for errors
3. Look for typos in code
4. Check Tailwind class names
5. Reset: Delete node_modules and npm install

BUILDING NEW FEATURES:
======================

To Add a New Page:
1. Create file in src/pages/
2. Import in App.jsx
3. Add route in Routes component
4. Add navigation link in Header

To Add a New Component:
1. Create file in src/components/
2. Create function component
3. Export as default
4. Import where needed
5. Use with props if needed

To Add State Management:
Simple (now): Use useState in components
Medium: Lift state to parent (already done)
Advanced: Use Context API or Redux

DEBUGGING EXAMPLES:
==================

Example 1: Items Not Showing in Cart
Check:
1. Is item being passed to addToCart?
2. Is state updating in App.jsx?
3. Is Cart.jsx receiving cartItems prop?
4. Is cart rendering items with map()?

Example 2: Filtering Not Working
Check:
1. Is searchTerm state updating?
2. Is filter logic correct?
3. Is useMemo recalculating?
4. Are restaurants being rendered?

Example 3: Navigation Not Working
Check:
1. Are Links using correct paths?
2. Is Route path correct?
3. Is component exported?
4. Is BrowserRouter wrapping app?

NEXT LEARNING STEPS:
===================

After mastering this app:
1. Add user authentication (login/signup)
2. Connect to real backend API
3. Add database (Firebase, MongoDB)
4. Add payment processing (Stripe)
5. Add user profiles and order history
6. Deploy to production
7. Add automated testing
8. Optimize for mobile
9. Add animations
10. Implement real-time updates

RESOURCES FOR LEARNING:
======================

React Concepts:
- Components
- JSX
- Props
- State (useState)
- Hooks
- React Router
- Conditional Rendering
- Lists and Keys

CSS/Styling:
- Flexbox
- Grid
- Box Model
- Responsive Design
- Tailwind CSS

Development Tools:
- VS Code
- Git
- npm
- Browser DevTools
- React DevTools

Online Learning:
- React.dev official docs
- Tailwind documentation
- Scrim (free YouTube tutorials)
- FreeCodeCamp
- Codecademy

COMMON MISTAKES TO AVOID:
========================

1. Forgetting to import components
2. Typos in prop names
3. Missing closing tags in JSX
4. Not exporting components
5. Incorrect file paths
6. Forgetting to add keys in lists
7. Modifying props directly
8. Not using keys in map()
9. Infinite loops in useEffect
10. Incorrect Tailwind class names

BEST PRACTICES:
===============

1. Keep components small and focused
2. Lift state only when necessary
3. Use meaningful variable names
4. Add comments in complex logic
5. Keep CSS organized
6. Test features before moving on
7. Commit changes to git regularly
8. Follow consistent formatting
9. Handle edge cases
10. Write readable code

DEPLOYMENT CHECKLIST:
====================

Before deploying:
[] Code builds without errors
[] All features tested
[] Mobile responsive working
[] Images loading properly
[] No console errors
[] Performance acceptable
[] SEO meta tags added
[] Environment variables set
[] Git commits organized
[] Ready for production

Happy Learning! Keep experimenting and building!
