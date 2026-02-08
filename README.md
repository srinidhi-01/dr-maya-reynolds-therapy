# Dr. Maya Reynolds Therapy Website

A modern, responsive therapy practice website built with Next.js, React, and Tailwind CSS.

## 🎨 Features

- **Modern Design**: Clean, professional therapy-focused design
- **Responsive**: Mobile-first design that works on all devices
- **Fast**: Built with Next.js for optimal performance
- **Accessible**: Semantic HTML and proper alt text
- **SEO Optimized**: Proper meta tags and heading hierarchy

## 🚀 Quick Start

### Prerequisites

Make sure you have installed:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation

1. **Open this folder in VS Code**
   ```
   File → Open Folder → Select "dr-maya-reynolds-therapy"
   ```

2. **Open the terminal in VS Code**
   ```
   Terminal → New Terminal
   (or press Ctrl + ` on Windows/Linux, Cmd + ` on Mac)
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   This will take 1-3 minutes. Wait for it to complete.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **View the website**
   Open your browser and go to:
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
dr-maya-reynolds-therapy/
├── app/
│   ├── layout.tsx          # Root layout with fonts & metadata
│   ├── page.tsx            # Main homepage (all sections)
│   └── globals.css         # Global styles
├── public/
│   └── images/
│       ├── dr-maya-reynolds.png   # Portrait photo
│       ├── office-1.png           # Office photo 1
│       └── office-2.png           # Office photo 2
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── next.config.js          # Next.js configuration
└── README.md               # This file
```

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#2C5F5D',    // Deep Teal
  secondary: '#E8DCC4',   // Warm Beige
  accent: '#D4A574',      // Muted Gold
}
```

### Change Content

Edit `app/page.tsx` - Find the section you want to change and update the text.

### Replace Images

1. Add new images to `public/images/`
2. Update image references in `app/page.tsx`

## 📦 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Check for code issues
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Click "Deploy"

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag the `.next` folder to [netlify.com](https://netlify.com)

## 🐛 Troubleshooting

### Port already in use
If you see "Port 3000 is already in use":
```bash
npm run dev -- -p 3001
```
Then visit `http://localhost:3001`

### Dependencies not installing
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Changes not showing
1. Make sure you saved the file (Ctrl+S / Cmd+S)
2. Refresh your browser
3. If still not working, restart the server (Ctrl+C, then `npm run dev`)

## 📄 License

© 2026 Dr. Maya Reynolds, PsyD. All rights reserved.

## 💡 Need Help?

1. Check the terminal for error messages
2. Make sure all files are in the correct folders
3. Verify Node.js is installed: `node --version`
4. Restart the development server

---

**Built with ❤️ using Next.js 14, React 18, and Tailwind CSS**
