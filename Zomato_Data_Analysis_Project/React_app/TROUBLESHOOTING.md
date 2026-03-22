TROUBLESHOOTING GUIDE - ZOMATO CLONE
===================================

Before trying fixes, restart VS Code and the terminal.

SETUP ISSUES:
============

Problem: "npm: command not found"
---------------------------------
Cause: Node.js not installed
Fix:
1. Go to https://nodejs.org/
2. Download LTS version
3. Run the installer
4. Restart computer
5. Try npm install again

Problem: "Port 3000 already in use"
----------------------------------
Cause: Another app using port 3000
Fixes:
Option 1 - Use different port:
1. Open vite.config.js
2. Find: server: { port: 3000 }
3. Change to: server: { port: 3001 }
4. Run: npm run dev

Option 2 - Stop other applications:
1. Close other apps
2. Wait 30 seconds
3. Run: npm run dev

Option 3 - Find and kill process:
Windows:
- Open Task Manager
- Find "node.exe"
- Right-click and "End Task"

Mac/Linux:
- In terminal type: lsof -i :3000
- Note the PID number
- Type: kill -9 PID_NUMBER

Problem: "Cannot find module"
-----------------------------
Causes: Missing dependencies or wrong path
Fixes:

Option 1 - Reinstall dependencies:
1. Press Ctrl + C to stop dev server
2. Delete node_modules folder
3. Type: npm install
4. Type: npm run dev
5. Wait for "Ready in" message

Option 2 - Check file paths:
1. Check imports in files
2. Verify relative paths are correct
3. File names must match exactly (case-sensitive on Mac/Linux)

Option 3 - Clear npm cache:
1. Type: npm cache clean --force
2. Type: npm install
3. Type: npm run dev

RUNTIME ISSUES:
==============

Problem: Blank white page
-----------------------
Cause: React not loading or compilation error
Fixes:

Step 1 - Check terminal for errors:
1. Look at terminal where npm run dev is running
2. Read error message carefully
3. Follow error hint to fix

Step 2 - Check browser console:
1. Press F12 to open DevTools
2. Click "Console" tab
3. Look for red error messages
4. Read the error and stack trace

Step 3 - Refresh page:
1. Press F5 (or Cmd+R on Mac)
2. For hard refresh: Ctrl+Shift+R

Step 4 - Clear browser cache:
1. Press Ctrl+Shift+Delete
2. Select "All time"
3. Click "Clear data"
4. Refresh page

Step 5 - Try different browser:
1. Open Chrome, Firefox, or Edge
2. Go to http://localhost:3000
3. See if issue persists

Problem: "Maximum call stack size exceeded"
------------------------------------------
Cause: Infinite loop, usually in rendering
Fixes:

Check these files:
1. App.jsx - Look for infinite loops
2. Components with useEffect without dependency array
3. Functions called directly instead of in event handlers

Example of wrong code:
function Bad() {
  const [count, setCount] = useState(0)
  return <div onClick={setCount(count + 1)}>  (WRONG!)
}

Correct:
function Good() {
  const [count, setCount] = useState(0)
  return <div onClick={() => setCount(count + 1)}>  (RIGHT!)
}

Problem: "Cannot read property 'map' of undefined"
-------------------------------------------------
Cause: Trying to map over undefined array
Fix: Check that data exists before using map()

Wrong:
{restaurants.map(r => <div>{r.name}</div>)}

Right:
{restaurants && restaurants.map(r => <div>{r.name}</div>)}

Or with optional chaining:
{restaurants?.map(r => <div>{r.name}</div>)}

STYLING ISSUES:
==============

Problem: Styling not applied
--------------------------
Causes: CSS not loaded, wrong class names, or cache
Fixes:

Option 1 - Hard refresh:
1. Press Ctrl+Shift+R (Cmd+Shift+R on Mac)
2. Wait for page to reload

Option 2 - Restart dev server:
1. Press Ctrl+C in terminal
2. Wait 5 seconds
3. Type: npm run dev

Option 3 - Check Tailwind installation:
1. In terminal type: npm ls tailwindcss
2. Should show version number
3. If not: npm install tailwindcss postcss autoprefixer

Option 4 - Verify className syntax:
Wrong: class="flex bg-red"
Right: className="flex bg-red-500"

Common mistakes:
- Missing color shade (red vs red-500)
- Spaces in className (grid gap-4 vs grid-gap-4)
- Typos in class names

Problem: Hover effects not working
--------------------------------
Fixes:
1. Make sure browser supports CSS
2. Check class syntax: hover:bg-red-600 (not hover-bg-red-600)
3. Check element is interactive (button, link, etc.)
4. Try: cursor-pointer on non-interactive elements

DATA & DISPLAY ISSUES:
====================

Problem: Restaurants not showing
-------------------------------
Causes: Data not loaded, components not rendering
Fixes:

Step 1 - Check data file:
1. Open src/data/mockData.js
2. Verify restaurants array has items
3. Check each object has required fields

Step 2 - Check Home component:
1. Open src/pages/Home.jsx
2. Verify mockData is imported
3. Check restaurants are being mapped

Step 3 - Use React DevTools:
1. Press F12
2. Go to Components tab
3. Select Home component
4. Check props values
5. Verify restaurants array is not empty

Problem: Images not loading
--------------------------
Causes: Internet connection, image URL broken, CORS issue
Fixes:

Option 1 - Check internet:
1. Open Google in new tab
2. If it loads, internet is working
3. If not, fix internet connection

Option 2 - Replace images:
1. Open src/data/mockData.js
2. Change image URLs to local paths
3. Or use different image URL

Option 3 - Check URL validity:
1. Copy image URL
2. Paste in new browser tab
3. If image loads, URL is valid
4. If not, URL is broken

From Unsplash to Local:
1. Download images
2. Save in public/ folder
3. Change URL: "https://..." to "/image-name.jpg"

Problem: Cart shows wrong count
-----------------------------
Fixes:

Check App.jsx:
1. Is cartItems state defined?
2. Is addToCart function working?
3. Is count calculation correct?

Check Header.jsx:
1. Is cartCount prop received?
2. Is condition correct: cartCount > 0

Debug with React DevTools:
1. Select Header component
2. Check cartCount value
3. Should equal array length

NAVIGATION ISSUES:
================

Problem: Links not working
------------------------
Cause: React Router not set up correctly
Fixes:

Check App.jsx:
1. Is BrowserRouter wrapping everything?
2. Are Routes inside Router?
3. Are all Route paths correct?

Wrong:
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
  </Routes>
</BrowserRouter>

Right: (same as above, should work)

Check Link components:
1. Using <Link> not <a>?
2. Path matches Route path exactly
3. Path format correct

Wrong: <Link to="home">
Right: <Link to="/">

Wrong: <Link to="/restaurant-details/1">
Right: <Link to="/restaurant/1">

Problem: URL changes but page doesn't
-----------------------------------
Fixes:
1. Hard refresh page (Ctrl+Shift+R)
2. Restart dev server
3. Check React DevTools for errors
4. Verify component renders in Routes

Problem: useParams returns undefined
----------------------------------
Fixes:
1. Check URL path in browser matches route
2. Check route path has :id placeholder
3. Check useParams is getting correct parameter name

Wrong route: <Route path="/restaurant" element={...} />
Right route: <Route path="/restaurant/:id" element={...} />

Wrong useParams: const { name } = useParams()
Right useParams: const { id } = useParams()

CART FUNCTIONALITY ISSUES:
=========================

Problem: Items not added to cart
------------------------------
Check:
1. Is addToCart function being called?
2. Is item object being passed?
3. Is state updating in App.jsx?
4. Is cart receiving updated cartItems?

Debug:
1. Add console.log in addToCart function
2. Open browser console (F12)
3. Click Add button
4. See if log appears
5. Check item object logged

Problem: Quantity not updating
----------------------------
Check:
1. Is updateQuantity function receiving correct parameters?
2. Is state being updated in App.jsx?
3. Is cart receiving updated cartItems?

Check quantityUpdate logic in App.jsx:
Should match cartItem.id with itemId being updated

Problem: Cart total wrong
----------------------
Check Cart.jsx calculations:
1. Subtotal: price × quantity for each item
2. Tax: subtotal × 0.05
3. Total: subtotal + delivery + tax

If wrong:
1. Check each formula
2. Verify prices in mockData
3. Check quantity values
4. Verify delivery charge

BUILD & DEPLOYMENT ISSUES:
=========================

Problem: npm run build fails
---------------------------
Fixes:
1. Fix any errors in terminal
2. Delete node_modules: rmdir node_modules /s (Windows) or rm -rf node_modules (Mac)
3. Reinstall: npm install
4. Try build again: npm run build

Problem: Built app doesn't work on server
----------------------------------------
Fixes:
1. Make sure serving 'dist' folder
2. Check all paths are relative not absolute
3. Verify environment variables set
4. Clear server cache
5. Try different browser

Problem: Vercel deployment fails
------------------------------
Fixes:
1. Push code to GitHub first
2. Connect Vercel to GitHub
3. Check build command is correct
4. Check environment variables set
5. Check logs on Vercel dashboard

PERFORMANCE ISSUES:
==================

Problem: App loads slowly
-----------------------
Causes: Large images, many components, network
Fixes:
1. Optimize images (compress before using)
2. Remove unused dependencies
3. Check Network tab in DevTools
4. Enable gzip compression on server
5. Use CDN for images

Problem: High CPU usage
---------------------
Usually: Infinite loop or constant re-rendering
Fixes:
1. Check browser DevTools
2. Look for infinite loops
3. Check useEffect dependencies
4. Use React DevTools Profiler
5. Restart dev server

SPECIFIC ERROR MESSAGES:
======================

"Error: ENOENT: no such file or directory"
- File path is wrong
- Check file exists
- Check spelling and case sensitivity

"SyntaxError: Unexpected token"
- Code syntax error
- Check for missing } ] ) or quotes
- Check balanced braces

"Cannot read property 'X' of undefined"
- Variable is undefined
- Add null/undefined check
- Verify data exists before using

"TypeError: X is not a function"
- Trying to call something that's not a function
- Check what X is
- Verify it's exported correctly

"React is not defined"
- React not imported
- Add: import React from 'react'
- (Not needed in newer React versions)

"Module not found: can't resolve 'X'"
- File doesn't exist
- Check path is correct
- Check file spelling and location

WINDOWS SPECIFIC ISSUES:
=======================

Terminal won't open:
- Right-click in folder → Open PowerShell here
- Or use Start menu → Terminal

Node not found in PowerShell:
- Try Command Prompt instead
- Or restart computer after Node install

File permission denied:
- Run terminal as Administrator
- Right-click terminal → Run as Administrator

Path issues:
- Use forward slashes / not backslashes \
- Or use ".\" for current directory

MAC SPECIFIC ISSUES:
===================

Permission denied:
- Use: sudo npm install
- Or: npm install -g instead of local
- Check node ownership: sudo chown -R $USER ~/.npm

M1/M2 Mac issues:
- Use Node LTS with ARM64 support
- Should work automatically with latest Node

Port already in use:
- Find process: lsof -i :3000
- Kill it: kill -9 PID

LINUX SPECIFIC ISSUES:
====================

Permission issues:
- Use: sudo npm install (risky)
- Or: sudo chown -R $USER /usr/local/lib/node_modules
- Better: use nvm (Node Version Manager)

Port permission denied:
- If port < 1024, need sudo
- Use port 3000+ instead
- Or: sudo npm run dev

Getting Help:
1. Google the full error message
2. Check Stack Overflow
3. Read GitHub issues
4. Ask in Dev.to community
5. Check project README

FINAL CHECKLIST:
===============

If nothing works:
[  ] Restart computer
[  ] Close VS Code
[  ] Delete node_modules
[  ] Run npm install
[  ] Run npm run dev
[  ] Open http://localhost:3000
[  ] Try different browser
[  ] Check for typos in files
[  ] Verify all files created
[  ] Check file permissions
[  ] Read error messages carefully
[  ] Google the error
[  ] Ask for help with full error details

Remember:
Most issues are:
1. Typos in file names or code
2. Missing npm install
3. Dev server not running
4. Browser cache
5. Port already in use

Take your time, read errors carefully, and try one fix at a time.

Good luck!
