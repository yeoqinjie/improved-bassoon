# 🚀 Deploy to Vercel - Quick Start

## Option 1: Deploy via Vercel CLI (Recommended)

Since Vercel requires authentication, you'll need to run this manually:

### Steps:

```bash
# 1. Navigate to project
cd /data/.openclaw/workspace/projects/1staid-website

# 2. Login to Vercel (opens browser for auth)
vercel login

# 3. Deploy to production
vercel --prod
```

**What will happen:**
1. Vercel will ask you to authenticate (browser opens)
2. It will detect Next.js automatically
3. Build will run (takes ~1-2 minutes)
4. You'll get a live URL immediately!

**Example output:**
```
✓ Deployed to production. Run `vercel --prod` to override.
https://1staid-healthcare.vercel.app
```

---

## Option 2: Deploy via Vercel Dashboard (Easiest)

### Step 1: Create Git Repository

```bash
cd /data/.openclaw/workspace/projects/1staid-website

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - 1st Aid Healthcare website"
```

### Step 2: Push to GitHub

**Option A - New Repository:**
1. Go to [github.com/new](https://github.com/new)
2. Create repository: `1staid-healthcare-website`
3. Run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/1staid-healthcare-website.git
git branch -M main
git push -u origin main
```

**Option B - Use existing account:**
```bash
# Add your GitHub repo URL
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 3: Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New Project"**
3. **Import Git Repository**
4. Select your GitHub repo: `1staid-healthcare-website`
5. Vercel auto-detects Next.js (no config needed!)
6. Click **"Deploy"**
7. Wait 1-2 minutes
8. **Done!** You'll get a URL like: `https://1staid-healthcare.vercel.app`

---

## Option 3: Manual Deployment (Without Git)

If you don't want to use Git:

```bash
cd /data/.openclaw/workspace/projects/1staid-website

# Login
vercel login

# Deploy directly
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? 1staid-healthcare-website
# - Directory? ./ (press enter)
# - Override settings? No

# Then deploy to production:
vercel --prod
```

---

## After Deployment

### 1. You'll Get a URL
Something like: `https://1staid-healthcare-website.vercel.app`

### 2. Add Custom Domain (Optional)

In Vercel Dashboard:
1. Go to Project Settings → Domains
2. Add your domain: `1staidhealthcare.sg` or `www.1staidhealthcare.sg`
3. Update your DNS records (Vercel will show you what to add)

**DNS Example:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME  
Name: www
Value: cname.vercel-dns.com
```

### 3. SSL Certificate
Vercel automatically provisions SSL (HTTPS) - no action needed!

---

## Vercel Features You Get (Free Tier)

✅ Automatic HTTPS/SSL  
✅ Global CDN (fast worldwide)  
✅ Auto-deploy on Git push  
✅ Preview deployments  
✅ 100GB bandwidth/month  
✅ Unlimited domains  
✅ Built-in analytics  

---

## Troubleshooting

### "Command not found: vercel"
```bash
npm install -g vercel
```

### Build fails on Vercel
- Check build logs in Vercel dashboard
- Ensure all dependencies in package.json
- Usually auto-fixes on retry

### Can't login
- Make sure you have a Vercel account (free signup at vercel.com)
- Use GitHub/GitLab/Bitbucket to sign up

---

## Quick Deploy Checklist

- [ ] Run `vercel login` (one time)
- [ ] Run `vercel --prod` from project directory
- [ ] Wait for build (~2 minutes)
- [ ] Get your live URL
- [ ] Test the site
- [ ] (Optional) Add custom domain
- [ ] Share with team!

---

## What Happens on Deploy?

1. **Upload**: Code uploaded to Vercel
2. **Build**: Runs `npm run build` automatically
3. **Optimize**: Next.js optimizations applied
4. **Deploy**: Distributed to global CDN
5. **Live**: URL is ready instantly!

**Typical deploy time**: 1-3 minutes

---

## Pro Tips

### Enable Auto-Deploy
Once linked to Git:
- Push to `main` branch = auto-deploy to production
- Push to other branches = preview deployments

### Environment Variables
If needed later, add in Vercel Dashboard:
- Project Settings → Environment Variables

### Preview Domains
Every deploy gets a unique URL for testing:
- `https://1staid-healthcare-git-main-yourname.vercel.app`

---

## Need Help?

**Vercel Docs**: https://vercel.com/docs  
**Deploy Button**: Just click "Deploy" in Vercel dashboard!

---

**Ready to go live?** Run:
```bash
cd /data/.openclaw/workspace/projects/1staid-website
vercel login
vercel --prod
```

🚀 Your site will be live in minutes!
