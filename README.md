# EPCOMON Showcase

A beautiful, animated showcase website for EPCOMON built with React, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start (HTML Version - No Installation Required)

Open either of these files directly in your browser:
- `epcomon-simple.html` - Lightweight version with vanilla HTML/CSS/JS
- `epcomon-showcase.html` - Full React version loaded via CDN

## 🛠️ Local Development Setup

### Prerequisites
1. Install Node.js from https://nodejs.org/ (LTS version recommended)
2. Restart your terminal/VS Code after installation

### Installation & Running

1. **Open terminal in this folder and install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser to:**
   ```
   http://localhost:3000
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
epcomon-showcase/
├── src/
│   ├── App.jsx          # Main React component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── epcomon-simple.html  # Standalone HTML version
└── epcomon-showcase.html # React CDN version
```

## ✨ Features

- **Multi-page navigation:** About, Milestones, Quality, Growth Hive, HER Impact, Josh & Guests, Contact
- **Smooth animations:** Powered by Framer Motion
- **Responsive design:** Works on all screen sizes
- **Modern styling:** Tailwind CSS with custom gradients
- **Professional typography:** Inter font family
- **Interactive elements:** Hover effects and transitions

## 🎨 Sections

1. **About** - EPCOMON mission and overview
2. **Milestones** - Technical achievements and modernization
3. **Quality** - Performance metrics and achievements
4. **Growth Hive** - Learning initiatives and skill development
5. **HER Impact** - Team member spotlights
6. **Josh & Guests** - Culture and leadership
7. **Contact** - Contact information

## 🔧 Troubleshooting

If you encounter any issues:

1. Make sure Node.js is properly installed: `node --version`
2. Clear npm cache: `npm cache clean --force`
3. Delete node_modules and reinstall: `rm -rf node_modules && npm install`
4. Try the HTML versions if React setup fails

## 📝 Notes

- The React version offers the best experience with smooth animations
- HTML versions work without any installation
- All versions contain the same content and functionality