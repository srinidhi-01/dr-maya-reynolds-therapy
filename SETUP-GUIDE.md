# 🚀 SETUP GUIDE - Start Here!

## ⚡ Quick Setup (5 Minutes)

Follow these steps EXACTLY to get your website running:

---

## STEP 1: Install Node.js

**What is it?** Node.js lets you run JavaScript on your computer.

1. Go to: **https://nodejs.org/**
2. Download the **LTS version** (green button - recommended)
3. Run the installer
4. Keep clicking "Next" with default settings
5. Click "Finish"

**Verify it worked:**
- Open Command Prompt (Windows) or Terminal (Mac)
- Type: `node --version`
- You should see: `v20.x.x` or similar

---

## STEP 2: Install VS Code

**What is it?** A code editor to view and edit your files.

1. Go to: **https://code.visualstudio.com/**
2. Download for your system (Windows/Mac/Linux)
3. Install with default settings

---

## STEP 3: Open the Project

1. **Extract this folder** to somewhere easy to find (like Desktop or Documents)
2. **Open VS Code**
3. Click: **File → Open Folder**
4. Navigate to the `dr-maya-reynolds-therapy` folder
5. Click **"Select Folder"**

You should now see all the files in the left sidebar.

---

## STEP 4: Open Terminal in VS Code

1. In VS Code, click **Terminal** in the top menu
2. Click **New Terminal**

OR use keyboard shortcut:
- Windows/Linux: `Ctrl + ` ` (backtick key, next to 1)
- Mac: `Cmd + ` `

A terminal panel opens at the bottom.

---

## STEP 5: Install Dependencies

In the terminal that just opened, type:

```bash
npm install
```

Then press **Enter**.

**What's happening?**
- Downloading all required packages (Next.js, React, Tailwind CSS)
- This takes 1-3 minutes
- You'll see lots of text scrolling - this is normal!

**When it's done, you'll see:**
```
added XXX packages in XXs
```

---

## STEP 6: Start the Website

In the same terminal, type:

```bash
npm run dev
```

Then press **Enter**.

**You should see:**
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
- Ready in 2.3s
```

---

## STEP 7: View Your Website

1. **Open your web browser** (Chrome, Firefox, Safari, Edge)
2. Type in the address bar: `http://localhost:3000`
3. Press Enter

**🎉 YOUR WEBSITE IS NOW RUNNING!**

You should see:
- Navigation at top
- "Therapy for Anxiety, Trauma & Burnout in Santa Monica" heading
- Dr. Maya Reynolds photo
- Office photos
- All sections working

---

## 🎨 Making Changes

### To Edit Text:
1. In VS Code, open `app/page.tsx`
2. Find the text you want to change
3. Edit it
4. **Press Ctrl+S (Windows/Linux) or Cmd+S (Mac) to save**
5. Go to your browser - **the page updates automatically!**

### To Change Colors:
1. Open `tailwind.config.js`
2. Change the color hex codes:
```javascript
primary: '#2C5F5D',    // Change to any hex color
secondary: '#E8DCC4',
accent: '#D4A574',
```
3. Save the file (Ctrl+S / Cmd+S)
4. Refresh your browser

### To Replace Images:
1. Add your new image to `public/images/` folder
2. Open `app/page.tsx`
3. Find: `<Image src="/images/old-name.png"`
4. Change to: `<Image src="/images/new-name.png"`
5. Save

---

## 🛑 Stopping the Server

When you're done working:
1. Go to the terminal in VS Code
2. Press: **Ctrl+C** (Windows/Linux) or **Cmd+C** (Mac)
3. The server stops

To start again: `npm run dev`

---

## ❓ Common Problems & Solutions

### "npm: command not found"
**Problem:** Node.js not installed properly
**Solution:** 
1. Reinstall Node.js from https://nodejs.org/
2. Restart your computer
3. Try `node --version` in terminal

### "Port 3000 is already in use"
**Problem:** Something else is using that port
**Solution:** Run on a different port:
```bash
npm run dev -- -p 3001
```
Then visit: `http://localhost:3001`

### Images not showing
**Problem:** Images in wrong folder
**Solution:** 
1. Check that images are in `public/images/`
2. Image names match exactly (case-sensitive!)
3. Paths in code use `/images/filename.png` (not `./images/`)

### Changes not appearing
**Solution:**
1. Make sure you **saved the file** (Ctrl+S / Cmd+S)
2. Refresh the browser (F5 or Cmd+R)
3. If still not working:
   - Stop server (Ctrl+C)
   - Start again: `npm run dev`

### "Module not found" errors
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

---

## 📂 What Each Folder Does

```
dr-maya-reynolds-therapy/
│
├── app/                  # Your website pages
│   ├── page.tsx         # Main homepage (EDIT THIS for content)
│   ├── layout.tsx       # Wrapper for all pages
│   └── globals.css      # Global styles
│
├── public/              # Static files
│   └── images/          # Put all images here
│
├── node_modules/        # Installed packages (DON'T EDIT)
│
└── package.json         # List of dependencies
```

---

## 🌐 Deploying to the Internet

### Option 1: Vercel (Easiest & Free)

1. Create account: **https://vercel.com/signup**
2. Click **"Add New Project"**
3. Click **"Import"** and select your folder
4. Click **"Deploy"**
5. Done! You get a URL like: `your-site.vercel.app`

### Option 2: Netlify (Also Free)

1. Create account: **https://www.netlify.com/signup**
2. Drag and drop your project folder
3. Done!

---

## ✅ Final Checklist

Before you start:
- [ ] Node.js installed (run `node --version`)
- [ ] VS Code installed
- [ ] Project folder extracted
- [ ] Opened folder in VS Code
- [ ] Terminal opened in VS Code
- [ ] Ran `npm install` successfully
- [ ] Ran `npm run dev`
- [ ] Browser shows website at localhost:3000

---

## 🆘 Still Need Help?

1. **Read the error message** in the terminal - it usually tells you what's wrong
2. **Google the error** - most issues have been solved before
3. **Check that files are in correct folders** - use the folder structure above
4. **Restart everything:**
   - Close VS Code
   - Reopen the folder
   - Run `npm install` again
   - Run `npm run dev` again

---

**You're all set! Enjoy building your therapy website! 🎉**

Questions? Check README.md for more details.
