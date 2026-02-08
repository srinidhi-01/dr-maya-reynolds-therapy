# 🎯 START HERE - Complete Beginner's Guide

## 👋 Welcome!

You've downloaded the **Dr. Maya Reynolds Therapy Website** project.

This guide will get you from zero to a running website in **10 minutes**.

---

## 📥 WHAT YOU DOWNLOADED

You should have a folder named:
```
dr-maya-reynolds-therapy
```

This folder contains everything you need to run the website.

---

## ⚡ SUPER QUICK START (For Beginners)

### Step 1: Install Node.js (2 minutes)

**Why?** Node.js lets you run the website on your computer.

1. Go to: https://nodejs.org/
2. Click the big green "LTS" button to download
3. Open the downloaded file
4. Click "Next" → "Next" → "Next" → "Install"
5. Close and reopen any open terminals/command prompts

**Check it worked:**
- Open Terminal (Mac) or Command Prompt (Windows)
- Type: `node -v`
- You should see a version number like `v20.11.0`

---

### Step 2: Install VS Code (2 minutes)

**Why?** This is where you'll view and edit your code.

1. Go to: https://code.visualstudio.com/
2. Download for your operating system
3. Install with default settings

---

### Step 3: Open the Project (1 minute)

1. Open **VS Code**
2. Click **File** → **Open Folder**
3. Find and select the `dr-maya-reynolds-therapy` folder
4. Click **Select Folder** (or **Open** on Mac)

You should now see all your files on the left side.

---

### Step 4: Open the Terminal (30 seconds)

In VS Code:
1. Click **Terminal** in the top menu bar
2. Click **New Terminal**

A panel opens at the bottom of the screen. This is your terminal.

---

### Step 5: Install Dependencies (2 minutes)

In the terminal that just opened, type this EXACTLY:

```bash
npm install
```

Press **Enter**.

**What's happening?**
- Downloading all required software packages
- Installing Next.js, React, Tailwind CSS, and other tools
- This takes 1-3 minutes

**Wait until you see:**
```
added 315 packages
```
(The number might be different - that's okay!)

---

### Step 6: Start the Website (30 seconds)

Still in the terminal, type:

```bash
npm run dev
```

Press **Enter**.

**You should see:**
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
✓ Ready in 2.3s
```

---

### Step 7: Open in Browser (30 seconds)

1. Open your web browser (Chrome, Firefox, Safari, Edge)
2. In the address bar, type: `localhost:3000`
3. Press **Enter**

**🎉 SUCCESS! Your website is running!**

You should see:
- A professional therapy website
- Dr. Maya Reynolds' information
- Office photos
- Navigation menu
- All sections working perfectly

---

## 🎨 WHAT YOU'RE SEEING

The website has these sections (scroll down to see them all):

1. **Hero** - "Therapy for Anxiety, Trauma & Burnout in Santa Monica"
2. **About** - Dr. Maya Reynolds' bio with photo
3. **Services** - Anxiety & Panic, Trauma Therapy, Burnout & Perfectionism
4. **Our Office** - Office photos and details
5. **FAQ** - Common questions
6. **Contact** - Location and contact info
7. **Footer** - Links and information

---

## ✏️ MAKING CHANGES

### Want to Change Text?

1. In VS Code, click on `app/page.tsx` in the left sidebar
2. Find the text you want to change (use Ctrl+F / Cmd+F to search)
3. Edit the text
4. Press **Ctrl+S** (Windows/Linux) or **Cmd+S** (Mac) to save
5. **Go to your browser - the page updates automatically!**

### Want to Change Colors?

1. In VS Code, click on `tailwind.config.js`
2. Find this section:
```javascript
colors: {
  primary: '#2C5F5D',    // Deep Teal
  secondary: '#E8DCC4',   // Warm Beige
  accent: '#D4A574',      // Muted Gold
}
```
3. Change the hex color codes (use a color picker online)
4. Save the file
5. Refresh your browser

### Want to Change Images?

1. Add your new image to the `public/images/` folder
2. Open `app/page.tsx`
3. Find the old image reference (like `/images/office-1.png`)
4. Change it to your new image name
5. Save and refresh

---

## 🛑 WHEN YOU'RE DONE

To stop the website:
1. Go to the terminal in VS Code
2. Press **Ctrl+C** (Windows/Linux) or **Cmd+C** (Mac)

To start it again later:
1. Open VS Code
2. Open the project folder
3. Open terminal
4. Type: `npm run dev`
5. Visit: `localhost:3000`

---

## ❓ TROUBLESHOOTING

### "npm is not recognized" or "command not found"
**Fix:** Node.js isn't installed or isn't in your system PATH
1. Reinstall Node.js from https://nodejs.org/
2. Restart your computer
3. Try again

### "Port 3000 is already in use"
**Fix:** Something else is using that port
```bash
npm run dev -- -p 3001
```
Then visit: `localhost:3001` instead

### Website looks broken or has no styling
**Fix:** 
1. Stop the server (Ctrl+C)
2. Delete the `.next` folder if it exists
3. Run `npm run dev` again
4. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)

### Images not showing
**Fix:**
1. Make sure images are in `public/images/` folder
2. Check that image names in code match exactly (case-sensitive!)
3. Image paths should be `/images/name.png` NOT `./images/name.png`

### I made changes but they don't appear
**Fix:**
1. Did you save the file? (Ctrl+S / Cmd+S)
2. Refresh your browser (F5 or Cmd+R)
3. Check the terminal for error messages (red text)

---

## 📚 HELPFUL DOCUMENTS

In this folder, you'll find:

- **SETUP-GUIDE.md** - Detailed setup instructions
- **README.md** - Technical documentation
- **FOLDER-STRUCTURE.md** - Explanation of all folders
- **This file** - Quick start guide

---

## 🌐 PUTTING IT ON THE INTERNET

Once you're happy with your website, you can deploy it for free:

### Option 1: Vercel (Recommended)
1. Go to https://vercel.com
2. Sign up with GitHub/Google
3. Click "New Project"
4. Upload your folder or connect GitHub
5. Click "Deploy"
6. Done! You get a free URL

### Option 2: Netlify
1. Go to https://netlify.com
2. Sign up
3. Drag your folder to their site
4. Done!

---

## ✅ CHECKLIST

Before you start, make sure:
- [ ] You downloaded the `dr-maya-reynolds-therapy` folder
- [ ] Node.js is installed (`node -v` in terminal shows version)
- [ ] VS Code is installed
- [ ] You opened the folder in VS Code
- [ ] You opened the terminal in VS Code
- [ ] You ran `npm install` and it finished
- [ ] You ran `npm run dev` and saw "Ready"
- [ ] You opened `localhost:3000` in your browser
- [ ] You see the therapy website

**If all are checked ✅ - YOU'RE DONE!**

---

## 🆘 NEED MORE HELP?

1. **Check the terminal** - Error messages tell you what's wrong
2. **Google the error** - Copy/paste the error message into Google
3. **Check file locations** - Make sure all files are in the right folders
4. **Restart everything**:
   - Close VS Code
   - Reopen the folder
   - Open terminal
   - Run `npm install` again
   - Run `npm run dev` again

---

## 💡 TIPS FOR BEGINNERS

- **The terminal is your friend** - It tells you what's happening
- **Save your files** - Changes won't appear until you save (Ctrl+S)
- **Refresh your browser** - Some changes need a manual refresh
- **Read error messages** - They usually explain the problem
- **Don't edit node_modules** - This folder is auto-generated
- **Keep the terminal open** - The website only runs while it's running
- **Use Ctrl+C to stop** - Always stop the server this way

---

## 🎯 WHAT'S NEXT?

Now that your website is running:

1. **Explore the code** in `app/page.tsx`
2. **Try changing some text** and see it update
3. **Experiment with colors** in `tailwind.config.js`
4. **Add your own images** to `public/images/`
5. **Learn more** from README.md
6. **Deploy it** to Vercel or Netlify when ready

---

**Congratulations! You're now running a professional therapy website! 🎉**

Remember: The server must be running (`npm run dev`) for the website to work.

Enjoy building! 🚀
