# 🚀 DeepTrust AI - Netlify Deployment Guide

This guide will help you deploy your DeepTrust AI application to Netlify.

## 📋 Prerequisites

- GitHub/GitLab account (recommended) or manual deployment
- Netlify account (free tier available)
- Google Gemini API key

## 🔧 Pre-Deployment Setup

### 1. Test Local Build
Before deploying, ensure your app builds correctly:

```bash
npm run build
npm run preview
```

### 2. Prepare Repository
Make sure all files are committed to your Git repository:

```bash
git add .
git commit -m "Prepare for Netlify deployment"
git push origin main
```

## 🌐 Netlify Deployment Options

### Option A: Deploy from Git Repository (Recommended)

1. **Connect to Netlify**
   - Log in to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Choose your Git provider (GitHub, GitLab, Bitbucket)
   - Select your `deeptrust-ai` repository

2. **Configure Build Settings**
   Netlify should auto-detect these settings from `netlify.toml`, but verify:
   - **Base directory:** `(leave empty)`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

3. **Set Environment Variables**
   - Go to Site settings → Environment variables
   - Add the following variable:
     ```
     VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
     ```

4. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy your app automatically

### Option B: Manual Deployment

1. **Build Locally**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `dist` folder to the deployment area
   - Note: You'll need to set environment variables after deployment

## ⚙️ Post-Deployment Configuration

### 1. Custom Domain (Optional)
- Go to Site settings → Domain management
- Add your custom domain
- Configure DNS settings as instructed

### 2. Environment Variables Setup
Ensure your environment variable is set:
- **Variable name:** `VITE_GEMINI_API_KEY`
- **Variable value:** Your Google Gemini API key

### 3. Build Hooks (Optional)
Set up automatic deployments:
- Go to Site settings → Build & deploy → Build hooks
- Create a new build hook for automatic deployments

## 🔒 Security Considerations

### API Key Security
- ✅ **DO:** Set API keys as environment variables in Netlify
- ❌ **DON'T:** Commit API keys to your repository
- ✅ **DO:** Use different API keys for development and production
- ❌ **DON'T:** Share your API keys publicly

### Content Security Policy
The `netlify.toml` file includes a secure Content Security Policy that:
- Allows connections only to Google's Gemini API
- Prevents XSS attacks
- Blocks unauthorized script execution

## 🚀 Performance Optimizations

Your app is configured with:
- **Code Splitting:** Separates React and vendor chunks
- **Minification:** Optimized JavaScript and CSS
- **Caching:** Static assets cached for 1 year
- **Compression:** Automatic image compression
- **Modern Build Target:** ES2015+ for better performance

## 📊 Monitoring and Analytics

### Build Status
Monitor your deployments:
- Site overview shows build status
- Deploy log provides detailed build information
- Failed builds show error messages for debugging

### Performance Monitoring
Consider adding:
- Google Analytics for user tracking
- Lighthouse CI for performance monitoring
- Error tracking with Sentry (optional)

## 🐛 Troubleshooting

### Common Issues and Solutions

**Build Fails:**
```
Check the deploy log for specific errors
Ensure all dependencies are in package.json
Verify environment variables are set correctly
```

**API Key Not Working:**
```
Verify VITE_GEMINI_API_KEY is set in Netlify environment variables
Check that the API key has the correct permissions
Ensure the key hasn't expired or been revoked
```

**Routing Issues:**
```
The netlify.toml file should handle SPA routing automatically
Check that redirects are properly configured
```

**Performance Issues:**
```
Enable Netlify's built-in optimizations:
- Asset optimization
- Image processing
- CDN acceleration
```

## 📈 Scaling Considerations

### For High Traffic
- Monitor Netlify bandwidth usage
- Consider upgrading to Pro plan for advanced features
- Implement caching strategies
- Use Netlify's Edge Functions if needed

### API Rate Limiting
- Monitor Google Gemini API usage
- Implement client-side rate limiting
- Consider caching frequently asked queries
- Set up usage alerts

## 🔄 Continuous Deployment

### Automatic Deployments
With Git integration, Netlify automatically:
1. Builds your site when you push to main branch
2. Runs tests (if configured)
3. Deploys if build succeeds
4. Sends notifications on success/failure

### Branch Deploys
- Create branch deploys for testing
- Set up deploy previews for pull requests
- Use different environment variables per branch

## 📞 Support Resources

- **Netlify Documentation:** https://docs.netlify.com/
- **Netlify Community:** https://community.netlify.com/
- **Google Gemini API Docs:** https://ai.google.dev/docs
- **Vite Documentation:** https://vitejs.dev/

## ✅ Post-Deployment Checklist

- [ ] App loads correctly at Netlify URL
- [ ] All pages and routes work (test /app route)
- [ ] API integration works (test with sample text)
- [ ] Environment variables are properly set
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate is active
- [ ] Performance is acceptable
- [ ] All three steps of the workflow function correctly
- [ ] Bengali text generation works
- [ ] Error handling works as expected

---

🎉 **Congratulations!** Your DeepTrust AI application is now live and helping combat health misinformation in Bangladesh!

For any deployment issues, check the Netlify deploy logs or contact support through the Netlify dashboard.