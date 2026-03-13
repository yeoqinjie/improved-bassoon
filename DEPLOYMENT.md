# Deployment Guide - 1st Aid Healthcare Website

## ✅ Build Status: SUCCESS

The website has been built successfully and is ready for deployment.

## 📊 Build Stats

- **Route**: `/` (Homepage)
- **Size**: 14.2 kB
- **First Load JS**: 102 kB
- **Build Type**: Static (SSG)
- **Status**: Production-ready

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Optimized for Next.js
- Free tier available
- Automatic deployments from Git
- Built-in CDN
- Zero configuration

**Steps:**

1. Push code to GitHub/GitLab/Bitbucket
2. Import project at [vercel.com](https://vercel.com)
3. Connect repository
4. Deploy (automatic)

**CLI Deployment:**
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2: Netlify

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Option 3: Traditional Hosting (cPanel, etc.)

```bash
# Build static export
npm run build

# Upload .next folder + public folder to server
# Configure web server to serve Next.js app
```

### Option 4: Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t 1staid-website .
docker run -p 3000:3000 1staid-website
```

## 🌐 Custom Domain Setup

### On Vercel:
1. Go to Project Settings → Domains
2. Add `1staidhealthcare.sg`
3. Update DNS records:
   - Type: `A` → Value: Vercel's IP
   - Or Type: `CNAME` → Value: `cname.vercel-dns.com`

### DNS Records (Example):
```
A       @           76.76.21.21
CNAME   www         cname.vercel-dns.com
```

## 🔧 Environment Variables

Currently none required. If you add features later:

```env
# .env.local (create this file)
NEXT_PUBLIC_GOOGLE_ANALYTICS=UA-XXXXXXXXX-X
NEXT_PUBLIC_API_URL=https://api.example.com
```

## ✅ Pre-Deployment Checklist

- [x] Build succeeds without errors
- [x] All components render correctly
- [x] Responsive design works (mobile/tablet/desktop)
- [x] SEO metadata in place
- [ ] Replace placeholder images with real photos
- [ ] Add Google Analytics (optional)
- [ ] Set up contact form backend (if needed)
- [ ] Add favicons
- [ ] Test on multiple browsers
- [ ] Run Lighthouse audit
- [ ] Add SSL certificate (auto on Vercel/Netlify)

## 📸 Image Optimization

**Current**: Using Unsplash placeholder images

**To Replace**:
1. Add high-quality training photos to `/public/images/`
2. Update image paths in components:
   - `Hero.tsx` - Training session photo
   - `PopularCourses.tsx` - Course-specific images
   - `Accreditation.tsx` - Certification wall photo
   - `Equipment.tsx` - Equipment photos

**Format**: Use WebP for best performance
```bash
# Convert images to WebP
npm install -g sharp-cli
sharp -i input.jpg -o output.webp
```

## 📊 Performance Optimization

### Current Status:
- ✅ Static rendering (fast)
- ✅ Tailwind CSS (minimal CSS)
- ✅ Next.js Image optimization ready
- ⚠️ Images need WebP conversion

### Recommended:
1. **Add favicons**:
   - Place `favicon.ico` in `/app/`
   - Add `icon.png` (512x512) in `/app/`

2. **Optimize fonts** (already done):
   - Using Next.js font optimization
   - Inter loaded from Google Fonts

3. **Add meta images**:
   - Create `opengraph-image.png` (1200x630) in `/app/`
   - Automatic OG tag generation

## 🔒 Security Headers

Add to `next.config.js`:

```javascript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }
]

module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}
```

## 📈 Analytics Setup (Optional)

### Google Analytics 4:
1. Create GA4 property
2. Add to `app/layout.tsx`:

```tsx
import Script from 'next/script'

// In <head>:
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

## 🧪 Testing Before Launch

```bash
# Local production test
npm run build
npm start

# Open http://localhost:3000
# Test all sections
# Test mobile responsiveness (Chrome DevTools)
# Test all links
```

### Browser Testing:
- Chrome (desktop + mobile)
- Safari (iOS)
- Firefox
- Edge

## 📞 Launch Day

1. ✅ Final content review
2. ✅ Replace all placeholder text/images
3. ✅ Test contact phone number works
4. ✅ Test WhatsApp link works
5. ✅ Deploy to production
6. ✅ Verify custom domain works
7. ✅ Check SSL certificate active
8. ✅ Test from mobile device
9. ✅ Submit to Google Search Console
10. ✅ Share with client for approval

## 🆘 Troubleshooting

### Build fails:
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Images not loading:
- Check image paths
- Verify Next.js Image domains in `next.config.js`
- Use absolute paths from `/public/`

### Styles not working:
```bash
# Rebuild Tailwind
npm run dev
# Check browser console for errors
```

## 📱 Mobile App (Future)

Consider Progressive Web App (PWA):
- Add `manifest.json`
- Enable offline support
- Add to home screen capability

---

**Status**: Ready for deployment ✅  
**Next Step**: Choose hosting platform and deploy  
**Recommendation**: Deploy to Vercel for fastest setup

Built by Dave | March 13, 2026
