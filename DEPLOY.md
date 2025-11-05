# 🚀 Deploy EPCOMON Showcase to Render

This guide will help you deploy your EPCOMON showcase to Render for free hosting.

## 📋 Prerequisites

- GitHub account
- Render account (sign up at https://render.com)
- Your project code (already ready!)

## 🛠️ Method 1: Deploy via GitHub (Recommended)

### Step 1: Create GitHub Repository

1. **Go to GitHub** and create a new repository:
   - Repository name: `epcomon-showcase`
   - Make it public (required for free Render hosting)
   - Don't initialize with README (we already have files)

2. **Push your code to GitHub:**
   ```bash
   # Initialize git repository
   git init
   
   # Add all files
   git add .
   
   # Commit files
   git commit -m "Initial commit - EPCOMON showcase"
   
   # Add remote origin (replace YOUR_USERNAME with your GitHub username)
   git remote add origin https://github.com/YOUR_USERNAME/epcomon-showcase.git
   
   # Push to GitHub
   git push -u origin main
   ```

### Step 2: Deploy on Render

1. **Go to Render.com** and sign in
2. **Click "New +"** → **"Static Site"**
3. **Connect your GitHub repository:**
   - Select your `epcomon-showcase` repository
   - Branch: `main`
4. **Configure build settings:**
   - **Name:** `epcomon-showcase`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. **Click "Create Static Site"**

### Step 3: Automatic Deployment

- Render will automatically build and deploy your site
- You'll get a live URL like: `https://epcomon-showcase.onrender.com`
- Every time you push to GitHub, Render will automatically redeploy

## 🛠️ Method 2: Deploy via Render YAML

If you prefer using the `render.yaml` file (already created):

1. **Follow Step 1 above** to push to GitHub
2. **In Render dashboard:**
   - Click "New +" → "Blueprint"
   - Connect your GitHub repository
   - Render will automatically detect the `render.yaml` file
   - Click "Apply"

## ⚡ Quick Deploy Commands

Run these in your project folder:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Deploy EPCOMON showcase to Render"

# Add your GitHub repository (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/epcomon-showcase.git

# Push to GitHub
git push -u origin main
```

## 📁 Build Configuration

Your project is already configured with:

✅ **package.json** - Contains build scripts  
✅ **vite.config.js** - Vite configuration  
✅ **render.yaml** - Render deployment configuration  
✅ **.gitignore** - Excludes unnecessary files  

## 🎯 Build Settings for Manual Setup

If configuring manually in Render dashboard:

- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Node Version:** `18` or higher
- **Install Command:** `npm install`

## 🌐 Custom Domain (Optional)

After deployment, you can:
1. Go to your site settings in Render
2. Add a custom domain
3. Render provides free SSL certificates

## 🔧 Troubleshooting

### Build Fails?
- Check that all dependencies are in `package.json`
- Ensure Node.js version compatibility
- Review build logs in Render dashboard

### Routing Issues?
- The `render.yaml` file includes proper routing for React Router
- All routes redirect to `index.html` for client-side routing

### Updates Not Showing?
- Check that changes are pushed to GitHub
- Render auto-deploys on git push
- Check deployment status in Render dashboard

## 📊 What You'll Get

- ✅ **Free hosting** on Render
- ✅ **Automatic deployments** from GitHub
- ✅ **HTTPS enabled** by default
- ✅ **CDN distribution** worldwide
- ✅ **Custom domain support**
- ✅ **Pull request previews**

## 🎉 Example URLs

After deployment, your EPCOMON showcase will be live at:
- Main site: `https://epcomon-showcase.onrender.com`
- All pages will work: `/milestones`, `/team`, `/contact`, etc.

## 📝 Notes

- **Free tier limitations:** Sites may sleep after 15 minutes of inactivity
- **Wake-up time:** ~30 seconds for sleeping sites
- **Build time:** Usually 2-5 minutes
- **Storage:** Unlimited for static sites

Your EPCOMON showcase is now ready for the world to see! 🌟