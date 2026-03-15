# ListingEngine — Landing Page

AI-powered Etsy listing optimizer. This is the waitlist landing page.

## Setup (5 minutes)

### Step 1: Set up Formspree (email collection)

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Click "New Form" → name it "ListingEngine Waitlist"
3. Copy the Form ID (looks like: `xwkgpqza`)
4. Open `src/App.jsx` and replace `YOUR_FORM_ID_HERE` with your ID

### Step 2: Test locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 — you should see the landing page.

### Step 3: Deploy to Vercel (free)

**Option A: Via GitHub (recommended)**

1. Create a new GitHub repo: `listingengine-landing`
2. Push this code:
   ```bash
   git init
   git add .
   git commit -m "initial landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/listingengine-landing.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
4. Click "Import Project" → Select your repo
5. Vercel auto-detects Vite — just click "Deploy"
6. Your site is live at `listingengine-landing.vercel.app`

**Option B: Via Vercel CLI**

```bash
npm install -g vercel
vercel
```

Follow the prompts. Done.

### Step 4: Add custom domain (optional)

1. Buy a domain (e.g., `listingengine.co` or `getlistingengine.com`)
2. In Vercel dashboard → Settings → Domains → Add your domain
3. Update DNS records as Vercel instructs

## Where to promote

1. **Reddit:** r/EtsySellers, r/Etsy, r/PrintOnDemand
2. **Facebook:** Etsy seller groups (search "Etsy sellers" — dozens with 10K+ members)
3. **Your social media:** Instagram/Facebook from BrillionCreations
4. **TikTok/Reels:** Screen recording of the tool in action

## Formspree free tier

- 50 submissions/month (enough for initial validation)
- Upgrade to $8/month for 100 submissions if needed
- All signups go to your email inbox automatically

## Tech stack

- Vite + React
- Formspree (email collection)
- Vercel (hosting)
- Google Fonts (DM Sans, DM Serif Display, Outfit)

Total monthly cost: **$0** (until you need a custom domain)
