# 🚀 Deployment Guide - Recipe Share

## Deploy to Vercel (Recommended)

### Method 1: Vercel CLI (Fastest)

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Navigate to project directory:
```bash
cd "d:\Downloads\Web Last Lab\recipe-share"
```

3. Login to Vercel:
```bash
vercel login
```

4. Deploy:
```bash
vercel
```

5. Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? Select your account
   - Link to existing project? **No**
   - What's your project's name? `recipe-share` (or your choice)
   - In which directory is your code located? `./`
   - Want to override the settings? **No**

6. Your app will be deployed! You'll get a URL like: `https://recipe-share-xxxx.vercel.app`

### Method 2: GitHub + Vercel Dashboard

1. **Push to GitHub:**
```bash
cd "d:\Downloads\Web Last Lab\recipe-share"
git init
git add .
git commit -m "Initial commit - Recipe Share app"
git branch -M main
git remote add origin https://github.com/yourusername/recipe-share.git
git push -u origin main
```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Done!** Your app will be live in minutes.

### Method 3: Vercel Git Integration

1. Create a new repository on GitHub/GitLab/Bitbucket
2. Push your code:
```bash
git remote add origin <your-repo-url>
git push -u origin main
```
3. Import in Vercel dashboard
4. Automatic deployments on every push!

## Build Settings (Auto-configured)

Vercel automatically detects these settings, but you can verify:

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

## Environment Variables

No environment variables are required for basic functionality!

The app works out of the box. If you want to add database or API integrations later, add them in Vercel Dashboard → Settings → Environment Variables.

## Custom Domain (Optional)

1. Go to your project in Vercel Dashboard
2. Click on "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Automatic Features on Vercel

✅ **Automatic HTTPS** - SSL certificates included
✅ **Edge Network** - Global CDN for fast loading
✅ **Automatic Previews** - Every PR gets a preview URL
✅ **Analytics** - Built-in web analytics
✅ **Image Optimization** - Automatic image optimization at edge
✅ **ISR Support** - Incremental Static Regeneration works automatically
✅ **Edge Runtime** - Your Edge API routes run on Vercel Edge Network

## Verifying Deployment

After deployment, test these features:

1. **Home Page** - Should load with all recipes
2. **Search** - Try searching for recipes (uses Edge Runtime)
3. **Add Recipe** - Submit a new recipe (Server Actions)
4. **Recipe Details** - Click on a recipe to view details
5. **Dashboard** - Try accessing the dashboard (Middleware protection)
6. **Like Button** - Test the like functionality (Server Actions + Revalidation)

## Performance Tips

Your app is already optimized with:
- ✅ Image optimization (Next.js Image)
- ✅ Static Generation for recipe pages
- ✅ ISR with 60-second revalidation
- ✅ Edge Runtime for API routes
- ✅ Router cache enabled
- ✅ Font optimization
- ✅ Script optimization

## Monitoring

After deployment, check:
- **Vercel Dashboard** → Your Project → Analytics
- **Deployment Logs** for any issues
- **Edge Network Logs** for Edge Runtime performance

## Troubleshooting

### Build Fails
- Check `npm run build` locally first
- Ensure all dependencies are in `package.json`
- Check Vercel build logs for specific errors

### Images Not Loading
- Verify remote image domains in `next.config.ts`
- Check image URLs are valid and accessible

### API Routes Not Working
- Verify route files are in `app/api/` directory
- Check Edge Runtime is properly configured
- Review Vercel function logs

## Local Testing Before Deployment

```bash
# Build production version
npm run build

# Test production build locally
npm start

# Access at http://localhost:3000
```

## Updating After Deployment

### With Vercel CLI:
```bash
vercel --prod
```

### With Git Integration:
```bash
git add .
git commit -m "Update message"
git push
```
Vercel will automatically rebuild and deploy!

## Cost

This application runs on Vercel's **FREE tier** which includes:
- Unlimited deployments
- HTTPS/SSL
- Global CDN
- 100GB bandwidth
- Web Analytics

Perfect for personal projects and portfolios!

---

**🎉 Ready to Deploy!**

Your Recipe Share app is production-ready and optimized for Vercel deployment. Just run `vercel` in the project directory and you're live!
