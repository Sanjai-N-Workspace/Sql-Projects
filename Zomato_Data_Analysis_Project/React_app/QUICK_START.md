QUICK START GUIDE - ZOMATO CLONE
================================

READ THIS FIRST!

BEFORE YOU START:
- Make sure Node.js is installed (https://nodejs.org/)
- Type "node --version" in terminal to verify

QUICK START COMMANDS:
====================

1. Install Dependencies (First time only)
   npm install

2. Start Development Server
   npm run dev

3. Stop Server
   Ctrl + C

4. Build for Production
   npm run build

5. Check for Code Issues
   npm run lint

That's it! The application will open at http://localhost:3000

WHAT YOU'LL SEE:
===============

Home Page:
- Header with Zomato logo and Cart button
- Search bar and cuisine filter
- 6 restaurant cards with images and info

Restaurant Page:
- Restaurant image and details
- Menu items organized by category
- Add buttons for each item

Cart Page:
- Your selected items
- Quantity controls
- Total with tax and delivery charges
- Order summary

FEATURES INCLUDED:
================

Search & Filter:
- Search by restaurant name
- Filter by cuisine type

Restaurant Cards:
- Image with rating badge
- Delivery time
- Delivery charge
- Location

Menu Management:
- Categorized menu items
- Individual item prices
- Add to cart functionality

Shopping Cart:
- View all items
- Change quantities
- Remove items
- Order summary with total

FOLDER STRUCTURE:
================

src/
├── components/        - Reusable UI components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── RestaurantCard.jsx
│   └── SearchBar.jsx
├── pages/            - Multi-page screens
│   ├── Home.jsx
│   ├── RestaurantDetails.jsx
│   └── Cart.jsx
├── data/
│   └── mockData.js    - Restaurant and menu data
├── App.jsx           - Main component with routing
└── main.jsx          - React entry point

CUSTOMIZATION QUICK TIPS:
========================

Add Restaurant:
- Edit src/data/mockData.js
- Add new object to restaurants array
- Refresh browser

Change Color Theme:
- Edit tailwind.config.js
- Modify colors in theme section
- Refresh browser

Update Text:
- Edit component files in src/
- Search for the text you want to change
- Refresh browser

Add Menu Items:
- Edit src/data/mockData.js
- Find a restaurant's menu array
- Add new item object
- Refresh browser

FILE SIZES:
===========

After npm install:
- node_modules/: 300-400 MB (not deployed)

After npm run build:
- dist/: 200-300 KB (this gets deployed)

COMMON TERMINAL COMMANDS:
========================

npm install          - Install all dependencies
npm run dev          - Start dev server
npm run build        - Create production build
npm run preview      - Preview production build
npm run lint         - Check code quality
Ctrl + C             - Stop running processes
clear / cls          - Clear terminal screen
cd folder_name       - Navigate to folder
ls / dir             - List files in folder

DEPLOYMENT:
===========

Ready to deploy? Options:

1. Vercel (Easiest)
   - Go to vercel.com
   - Connect your GitHub
   - Deploy

2. Netlify
   - Go to netlify.com
   - Drag and drop 'dist' folder
   - Done

3. GitHub Pages
   - Push to GitHub
   - Enable Pages in settings
   - Done

BROWSER SHORTCUTS:
=================

Ctrl + R              - Refresh page
Ctrl + Shift + R      - Hard refresh (clear cache)
F12                   - Open Developer Tools
Ctrl + Alt + I        - Open Inspector
Ctrl + Alt + J        - Open Console

KEYBOARD NAVIGATION:
===================

Tab                   - Navigate between elements
Enter                 - Click focused element
Up/Down Arrow         - Scroll or navigate lists
Escape                - Close modals

KEYBOARD SHORTCUTS IN VS CODE:
==============================

Ctrl + S              - Save file
Ctrl + Z              - Undo
Ctrl + Y              - Redo
Ctrl + F              - Find
Ctrl + H              - Find and Replace
Ctrl + /              - Toggle comment
Alt + Up/Down         - Move line up/down
Ctrl + D              - Select next occurrence
Ctrl + L              - Select entire line

DEBUGGING TIPS:
==============

Open Developer Console:
1. Press F12
2. Go to Console tab
3. See error messages
4. Search for "error" keyword

Check Network:
1. Press F12
2. Go to Network tab
3. Check if images are loading
4. See API calls (if any)

Check Styles:
1. Right-click on element
2. Select "Inspect" or "Inspect Element"
3. See applied CSS styles
4. Edit styles to test

PERFORMANCE TIPS:
================

Your app loads fast because:
- Vite for quick development builds
- Tailwind CSS with minimal styles
- Local mock data (no API calls)
- Optimized components

To keep it fast:
- Avoid loading large images
- Keep components small
- Use React.memo for expensive components
- Minimize external libraries

SECURITY NOTES:
==============

This app:
- Runs only in browser
- No server-side code
- No direct database access
- Uses mock data only

When adding real backend:
- Use HTTPS for API calls
- Never hardcode secrets
- Validate all user input
- Use environment variables

ENVIRONMENTAL VARIABLES:
=======================

To add env variables:
1. Create .env file in root
2. Add: VITE_VARIABLE_NAME=value
3. Access in code: import.meta.env.VITE_VARIABLE_NAME
4. Don't commit .env file

TESTING SCENARIOS:
=================

Test These Workflows:

1. Search Test
   - Type restaurant name - should filter
   - Clear search - should show all
   - Type partial name - should match

2. Filter Test
   - Select cuisine - should filter
   - Select another - should update
   - Select "All" - should show all

3. Add to Cart Test
   - Click Add button - item added
   - See notification
   - Cart count increases

4. Cart Test
   - Increase quantity - total updates
   - Decrease quantity - total updates
   - Remove item - removed from cart
   - Empty cart - show empty message

5. Navigation Test
   - Click restaurant - goes to details
   - Click back - returns to home
   - Click Cart - shows cart page
   - Click Home - returns to home

LEARNING PATH:
==============

Week 1:
- Understand project structure
- Make small UI changes
- Add new restaurants

Week 2:
- Modify components
- Learn React hooks
- Add new features

Week 3:
- Connect to real API
- Add authentication
- Deploy online

RESOURCES:
=========

Learn React:
https://react.dev

Tailwind CSS:
https://tailwindcss.com

React Router:
https://reactrouter.com

Vite:
https://vitejs.dev

Deployment Guides:
- Vercel: vercel.com/guides
- Netlify: netlify.com/start
- GitHub Pages: pages.github.com

TROUBLESHOOTING:
================

Port 3000 in use:
→ Change port in vite.config.js or wait/close other apps

Blank white page:
→ Wait for load, press F5, check console for errors

Module not found:
→ npm install to reinstall dependencies

Styling not working:
→ Hard refresh page (Ctrl+Shift+R)

Changes not reflecting:
→ Stop dev server and restart it

Images broken:
→ Check internet connection (uses Unsplash URLs)

Error in console:
→ Read error message, check file name in error

NEXT STEPS:
==========

After setup:
1. Explore the application
2. Test all features
3. Read the code to understand how it works
4. Make small customizations
5. Add your own data
6. Deploy to the web
7. Continue learning React

NEED HELP?
==========

Check These Files:
- README.md - Detailed documentation
- SETUP_INSTRUCTIONS.md - Detailed setup guide
- Package.json - dependencies and scripts
- Components - Well-commented code

Remember:
The best way to learn is by EXPERIMENTING!
Change things, break things, fix them.
That's how you learn programming.

HAPPY CODING!
=============

You now have a fully functional Zomato Clone built with React!

Take your time to understand the code.
Experiment with changes.
Have fun building!

Good luck!
