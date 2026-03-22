SETUP INSTRUCTIONS FOR ZOMATO CLONE PROJECT
=============================================

IMPORTANT: Follow these steps EXACTLY in order. Do NOT skip any step.

STEP 1: OPEN TERMINAL/COMMAND PROMPT
====================================

Windows:
- Right-click in the project folder
- Select "Open Terminal Here" or "Open PowerShell window here"

OR

- Press Windows + R
- Type: cmd
- Press Enter
- Navigate to: C:\Users\Hp\Desktop\sql_notebook\git repo\Zomato Data Analysis & Engineering Project\project

Mac/Linux:
- Open Terminal
- Navigate to the project folder using: cd path/to/project

STEP 2: INSTALL NODE.JS (If not already installed)
==================================================

Check if Node.js is installed:
Type: node --version

If you see a version number, skip to STEP 3.

If NOT installed:
- Go to https://nodejs.org/
- Download the LTS (Long Term Support) version
- Install it with default settings
- Restart your computer

STEP 3: INSTALL PROJECT DEPENDENCIES
====================================

In your terminal, type:
npm install

Wait for it to complete (it may take 2-5 minutes).
You'll see many messages - this is normal.

STEP 4: START THE DEVELOPMENT SERVER
===================================

Type:
npm run dev

You should see:
- Local: http://localhost:3000
- Ready in (time)

The project will automatically open in your default browser.

If it doesn't open automatically:
- Open your browser (Chrome, Edge, Firefox, Safari)
- Go to: http://localhost:3000

STEP 5: TEST THE APPLICATION
============================

Home Page:
- You should see "Order Food Online" heading
- 6 restaurants should be visible
- Try searching by restaurant name
- Try filtering by cuisine

Click on a Restaurant:
- Click any restaurant card
- You should see the menu organized by categories
- Click "Add" button on any item
- You should see a green notification: "Item added to cart!"

Check Cart:
- Click "Cart" button in top right
- You should see the item you added
- Try increasing/decreasing quantity
- Try removing items
- Check the total amount

STEP 6: STOP THE SERVER
=======================

To stop the development server:
- Press Ctrl + C in your terminal

To start again:
- Type: npm run dev

COMMON ISSUES & FIXES
====================

Issue 1: "npm: command not found"
Fix: Node.js is not installed. Go back to STEP 2 and install Node.js

Issue 2: "Port 3000 is already in use"
Fix: 
- Close other applications using port 3000
- OR stop the server and wait 30 seconds
- OR change port in vite.config.js: server: { port: 3001 }

Issue 3: "Cannot find module"
Fix:
- Delete the node_modules folder
- Type: npm install
- Type: npm run dev

Issue 4: Images not loading
Fix:
- Check your internet connection
- Images are fetched from Unsplash (online source)

Issue 5: Blank white page
Fix:
- Wait 10-15 seconds for the app to load
- Press Ctrl + Shift + Delete to clear cache
- Refresh the page (Ctrl + R or Cmd + R)
- Check browser console for errors (F12 key)

STEP 7: BUILD FOR PRODUCTION
============================

When you're ready to deploy:

Type:
npm run build

This creates an optimized version in the 'dist' folder.
You can upload this 'dist' folder to any hosting service.

To test the production build locally:
npm run preview

DEPLOYMENT OPTIONS
==================

To share your app online, you can deploy to:

1. Vercel (Easiest for React)
   - Go to https://vercel.com
   - Sign up with GitHub
   - Import your project
   - Deploy

2. Netlify
   - Go to https://netlify.com
   - Connect your GitHub repository
   - Deploy

3. GitHub Pages
   - Add this to vite.config.js: base: '/repo-name/'
   - Create GitHub repository
   - Push code and enable Pages

MODIFYING THE PROJECT
====================

To add your own restaurants:
1. Open: src/data/mockData.js
2. Find the restaurants array
3. Copy one restaurant object
4. Paste it and modify the details
5. Refresh your browser (Ctrl + R)

To change colors:
1. Open: tailwind.config.js
2. Find the colors section
3. Change the color codes (hex format)
4. Refresh your browser

To add new menu items:
1. Open: src/data/mockData.js
2. Find a restaurant's menu array
3. Add a new item object with id, name, price, category
4. Refresh your browser

PROJECT FOLDER STRUCTURE AFTER SETUP
===================================

project/
├── node_modules/          (Created after npm install)
├── dist/                  (Created after npm run build)
├── src/
│   ├── components/
│   ├── pages/
│   ├── data/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md

FIRST-TIME SETUP CHECKLIST
==========================

[] Step 1: Opened Terminal in project folder
[] Step 2: Checked/Installed Node.js (node --version works)
[] Step 3: Ran npm install (completed without errors)
[] Step 4: Ran npm run dev (server running at localhost:3000)
[] Step 5: Tested Home page - 6 restaurants visible
[] Step 5: Tested search functionality
[] Step 5: Tested adding item to cart
[] Step 5: Tested cart page
[] Step 6: Know how to stop server (Ctrl + C)

GETTING HELP
===========

If you encounter errors:
1. Read the error message in the terminal/console
2. Check browser console (F12 > Console tab)
3. Check if all files are created properly
4. Delete node_modules and reinstall (npm install)
5. Try a different browser

CONGRATULATIONS!
================

Your Zomato Clone application is now ready!

Key things to remember:
- npm install: Installs dependencies (do once)
- npm run dev: Starts the development server
- Ctrl + C: Stops the server
- npm run build: Creates production build

Now you can:
- Customize the design
- Add more restaurants
- Modify the UI
- Learn React concepts
- Deploy to production

Happy coding! Enjoy your React learning journey.
