# 🚀 Deployment Guide - Mayur Patil Portfolio

Quick guide to deploy your portfolio website to production.

## Option 1: Vercel (Recommended) ⭐

### Why Vercel?
- ✅ Free hosting for static sites
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Instant deployments
- ✅ Custom domain support

### Steps:

1. **Create a Vercel account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import your project**
   - Click "New Project"
   - Import from GitHub (or upload folder)
   - Select your portfolio repository

3. **Configure (auto-detected)**
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: (leave empty)

4. **Deploy**
   - Click "Deploy"
   - Wait 30-60 seconds
   - Your site is live! 🎉

5. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### Using Vercel CLI:

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to portfolio folder
cd d:\portfolio

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (your account)
# - Link to existing project? No
# - Project name? mayur-portfolio
# - Directory? ./
# - Deploy? Yes
```

---

## Option 2: Netlify

### Why Netlify?
- ✅ Free hosting
- ✅ Drag-and-drop deployment
- ✅ Form handling built-in
- ✅ Automatic HTTPS

### Steps:

1. **Create a Netlify account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub

2. **Deploy via Drag & Drop**
   - Go to [netlify.com/drop](https://app.netlify.com/drop)
   - Drag your `portfolio` folder
   - Wait for deployment
   - Your site is live! 🎉

3. **Or deploy via GitHub**
   - Click "New site from Git"
   - Connect to GitHub
   - Select repository
   - Deploy

4. **Custom Domain (Optional)**
   - Go to Site Settings → Domain Management
   - Add custom domain
   - Update DNS records

### Using Netlify CLI:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Navigate to portfolio folder
cd d:\portfolio

# Deploy
netlify deploy

# For production:
netlify deploy --prod
```

---

## Option 3: GitHub Pages

### Why GitHub Pages?
- ✅ Free hosting
- ✅ Integrated with GitHub
- ✅ Easy to update

### Steps:

1. **Create GitHub repository**
   ```bash
   cd d:\portfolio
   git init
   git add .
   git commit -m "Initial portfolio commit"
   ```

2. **Push to GitHub**
   ```bash
   # Create repo on github.com first, then:
   git remote add origin https://github.com/mayurpatil10001/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from branch
   - Branch: `main` / `root`
   - Save

4. **Access your site**
   - URL: `https://mayurpatil10001.github.io/portfolio/`
   - Wait 2-3 minutes for first deployment

---

## Option 4: Custom Server

If you have your own hosting:

1. **Upload files via FTP/SFTP**
   - Upload all files to your web server
   - Ensure `index.html` is in the root directory

2. **Configure web server**
   - Apache: Use `.htaccess` for redirects
   - Nginx: Configure server block

---

## Post-Deployment Checklist

After deploying, verify:

- [ ] Website loads correctly
- [ ] All images display properly
- [ ] Navigation works smoothly
- [ ] Contact form submits (if configured)
- [ ] Resume downloads successfully
- [ ] Mobile responsiveness works
- [ ] All links (GitHub, LinkedIn) work
- [ ] Page loads in <2 seconds
- [ ] HTTPS is enabled
- [ ] Custom domain configured (if applicable)

---

## Adding Google Analytics

1. **Create GA4 property**
   - Go to [analytics.google.com](https://analytics.google.com)
   - Create account and property
   - Get Measurement ID (G-XXXXXXXXXX)

2. **Add to website**
   - Open `index.html`
   - Add before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

3. **Redeploy**
   - Commit and push changes
   - Or redeploy via Vercel/Netlify

---

## Updating Your Portfolio

### For Vercel/Netlify (GitHub connected):
```bash
# Make changes to files
git add .
git commit -m "Update portfolio content"
git push

# Automatic deployment triggers!
```

### For manual deployment:
```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod
```

---

## Troubleshooting

### Images not loading
- Check file paths are relative (./assets/image.jpg)
- Verify images exist in assets folder
- Check file extensions match HTML

### 404 errors
- Ensure index.html is in root directory
- Check deployment configuration
- Verify all file paths are correct

### Slow loading
- Optimize images (compress to <200KB each)
- Enable caching headers
- Use CDN (automatic with Vercel/Netlify)

### Form not working
- Configure form backend (Formspree/EmailJS)
- Update form action in HTML
- Test form submission

---

## Custom Domain Setup

### For Vercel:
1. Add domain in Vercel dashboard
2. Update DNS records:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### For Netlify:
1. Add domain in Netlify dashboard
2. Update DNS records:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   
   Type: CNAME
   Name: www
   Value: [your-site].netlify.app
   ```

---

## Performance Optimization

After deployment, check:

1. **Google PageSpeed Insights**
   - URL: [pagespeed.web.dev](https://pagespeed.web.dev)
   - Target: 90+ score

2. **GTmetrix**
   - URL: [gtmetrix.com](https://gtmetrix.com)
   - Check load time and optimization

3. **Mobile-Friendly Test**
   - URL: [search.google.com/test/mobile-friendly](https://search.google.com/test/mobile-friendly)

---

## Need Help?

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Netlify Docs:** [docs.netlify.com](https://docs.netlify.com)
- **GitHub Pages:** [pages.github.com](https://pages.github.com)

---

**Ready to deploy?** Choose your platform and follow the steps above! 🚀

Your portfolio will be live in minutes!
