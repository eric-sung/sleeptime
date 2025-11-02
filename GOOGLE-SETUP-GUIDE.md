# Google Analytics & AdSense Setup Guide

This guide will help you set up Google Analytics 4 and Google AdSense for your Sleep Time Calculator website.

---

## 📊 Google Analytics 4 Setup

### Step 1: Create Google Analytics Account

1. Go to [Google Analytics](https://analytics.google.com/)
2. Click **"Start measuring"** or **"Admin"** (if you have an account)
3. Create a new **Property**:
   - Property name: `Sleep Time Calculator`
   - Reporting time zone: Your timezone
   - Currency: Your currency

### Step 2: Create Data Stream

1. In your property, click **"Data Streams"**
2. Click **"Add stream"** → **"Web"**
3. Enter your website details:
   - Website URL: `https://sleeptime-calculator.com`
   - Stream name: `Sleep Time Calculator - Web`
4. Click **"Create stream"**

### Step 3: Get Measurement ID

1. After creating the stream, you'll see your **Measurement ID**
2. It looks like: `G-XXXXXXXXXX`
3. Copy this ID

### Step 4: Add to Environment Variables

1. Create a `.env.local` file in your project root (if not exists)
2. Add your Measurement ID:

```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

3. Replace `G-XXXXXXXXXX` with your actual Measurement ID

### Step 5: Verify Installation

1. Run your development server: `npm run dev`
2. Open your website in a browser
3. Go back to Google Analytics
4. Click **"Realtime"** in the left sidebar
5. You should see your visit appear within 30 seconds

---

## 💰 Google AdSense Setup

### Step 1: Create AdSense Account

1. Go to [Google AdSense](https://www.google.com/adsense/)
2. Click **"Get Started"**
3. Sign in with your Google account
4. Fill in your website details:
   - Website URL: `https://sleeptime-calculator.com`
   - Country: Your country
5. Accept terms and conditions

### Step 2: Add AdSense Code

1. After account creation, you'll get your **Publisher ID**
2. It looks like: `ca-pub-XXXXXXXXXXXXXXXX`
3. Copy this ID

### Step 3: Add to Environment Variables

1. Open your `.env.local` file
2. Add your Publisher ID:

```bash
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX
```

3. Replace `ca-pub-XXXXXXXXXXXXXXXX` with your actual Publisher ID

### Step 4: Connect Your Site

1. In AdSense dashboard, go to **"Sites"**
2. Click **"Add site"**
3. Enter your domain: `sleeptime-calculator.com`
4. The AdSense code is already added via our components
5. Click **"Save and continue"**

### Step 5: Create Ad Units

1. Go to **"Ads"** → **"By ad unit"**
2. Click **"New ad unit"**

#### Create Display Ad (Top Banner)
1. Select **"Display ads"**
2. Name: `Top Banner`
3. Ad size: **Responsive**
4. Click **"Create"**
5. Copy the **Ad slot ID** (e.g., `1234567890`)
6. Update in `/app/page.tsx`:
   ```tsx
   <AdBanner dataAdSlot="YOUR_AD_SLOT_ID" />
   ```

#### Create Display Ad (Middle Banner)
1. Repeat the process
2. Name: `Middle Banner`
3. Copy the Ad slot ID
4. Update the second AdBanner component

### Step 6: Verify AdSense

1. Deploy your website to production
2. Wait 24-48 hours for Google to review
3. Check AdSense dashboard for approval status
4. Once approved, ads will start showing

---

## 🔧 Configuration Files

### Environment Variables (`.env.local`)

```bash
# Google Analytics 4
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Google AdSense
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX
```

**Important**: 
- Never commit `.env.local` to Git (it's already in `.gitignore`)
- Use `.env.example` as a template for team members

---

## 📍 Ad Placement Locations

### Current Ad Placements:

1. **Top Banner** (`/app/page.tsx` - Line ~209)
   - Location: Below header, above calculator
   - Format: Horizontal banner
   - Ad Slot: Update with your ID

2. **Middle Banner** (`/app/page.tsx` - Line ~516)
   - Location: Between history and articles
   - Format: Rectangle
   - Ad Slot: Update with your ID

### Recommended Additional Placements:

3. **Article Pages** - Add to article templates
   - After introduction paragraph
   - Middle of article content
   - Before related articles section

4. **Sidebar Ads** (if you add a sidebar)
   - Sticky sidebar ad
   - Multiple ad units

---

## 🎨 Customizing Ad Appearance

### AdBanner Component Props

```tsx
<AdBanner 
  dataAdSlot="1234567890"           // Your ad slot ID
  dataAdFormat="auto"                // auto, horizontal, rectangle, vertical
  dataFullWidthResponsive={true}    // Responsive sizing
  className="my-8"                   // Tailwind classes for spacing
/>
```

### Ad Formats:
- `auto` - Automatically adjusts to available space
- `horizontal` - Wide banner (728x90, 970x90)
- `rectangle` - Square/rectangle (300x250, 336x280)
- `vertical` - Skyscraper (120x600, 160x600)

---

## 📈 Analytics Events (Optional Enhancement)

### Track Custom Events

Add to your calculator when users perform actions:

```tsx
// Track calculation
gtag('event', 'calculate_sleep_time', {
  'event_category': 'calculator',
  'event_label': mode,
  'value': sleepHours
});

// Track article views
gtag('event', 'view_article', {
  'event_category': 'content',
  'event_label': articleTitle
});
```

---

## 🚀 Deployment Checklist

### Before Going Live:

- [ ] Add Google Analytics Measurement ID to `.env.local`
- [ ] Add Google AdSense Publisher ID to `.env.local`
- [ ] Update ad slot IDs in components
- [ ] Test Analytics in development
- [ ] Deploy to production
- [ ] Verify Analytics tracking in real-time
- [ ] Submit site for AdSense review
- [ ] Wait for AdSense approval (24-48 hours)
- [ ] Monitor ad performance

### After Deployment:

- [ ] Check Analytics dashboard daily
- [ ] Monitor AdSense earnings
- [ ] Optimize ad placements based on performance
- [ ] Review user behavior in Analytics
- [ ] A/B test different ad positions
- [ ] Ensure ads don't hurt user experience

---

## 🔒 Privacy Compliance

### GDPR/CCPA Considerations:

1. **Update Privacy Policy** (`/app/privacy/page.tsx`)
   - Add section about Google Analytics
   - Add section about Google AdSense
   - Explain cookie usage
   - Provide opt-out instructions

2. **Cookie Consent** (Optional but recommended)
   - Consider adding a cookie consent banner
   - Allow users to opt-out of tracking
   - Respect Do Not Track settings

3. **Data Processing Agreement**
   - Sign Google's Data Processing Amendment
   - Available in Google Analytics settings

---

## 📊 Monitoring Performance

### Google Analytics Reports to Watch:

1. **Realtime** - Current visitors
2. **Engagement** - User behavior
3. **Acquisition** - Traffic sources
4. **Retention** - Returning users
5. **Events** - Custom events (if implemented)

### Google AdSense Metrics:

1. **Estimated earnings** - Daily revenue
2. **Page RPM** - Revenue per 1000 impressions
3. **Impressions** - Ad views
4. **Clicks** - Ad clicks
5. **CTR** - Click-through rate

---

## 🐛 Troubleshooting

### Analytics Not Working?

1. Check if Measurement ID is correct
2. Verify `.env.local` file exists and is loaded
3. Check browser console for errors
4. Disable ad blockers for testing
5. Wait 24-48 hours for data to appear

### Ads Not Showing?

1. Verify AdSense account is approved
2. Check if Publisher ID is correct
3. Ensure ad slot IDs are correct
4. Wait 24-48 hours after approval
5. Check AdSense dashboard for policy violations
6. Disable ad blockers for testing
7. Verify site has enough content (AdSense requirement)

### Common Issues:

- **"Ads.txt file missing"** - Create `/public/ads.txt` file
- **"Insufficient content"** - Add more articles (you have 6, which is good)
- **"Policy violation"** - Review AdSense policies
- **"Low traffic"** - Need minimum traffic for approval

---

## 📝 ads.txt File

Create `/public/ads.txt` after AdSense approval:

```
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

Replace `pub-XXXXXXXXXXXXXXXX` with your Publisher ID.

---

## 🎯 Best Practices

### Analytics:
- Set up goals and conversions
- Create custom reports
- Monitor bounce rate
- Track user flow
- Analyze traffic sources

### AdSense:
- Don't click your own ads
- Don't encourage clicks
- Place ads naturally
- Don't exceed 3 ads per page
- Maintain good user experience
- Monitor ad performance
- Experiment with placements
- Follow AdSense policies

---

## 📞 Support Resources

- **Google Analytics Help**: https://support.google.com/analytics
- **Google AdSense Help**: https://support.google.com/adsense
- **Analytics Academy**: https://analytics.google.com/analytics/academy/
- **AdSense Community**: https://support.google.com/adsense/community

---

## ✅ Quick Start Summary

1. **Get IDs**:
   - Google Analytics: `G-XXXXXXXXXX`
   - Google AdSense: `ca-pub-XXXXXXXXXXXXXXXX`

2. **Add to `.env.local`**:
   ```bash
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX
   ```

3. **Update Ad Slots** in `/app/page.tsx`:
   - Replace `"1234567890"` with actual ad slot IDs
   - Replace `"0987654321"` with actual ad slot IDs

4. **Deploy and Monitor**:
   - Deploy to production
   - Verify tracking
   - Wait for AdSense approval
   - Monitor performance

---

**Note**: This setup is already integrated into your codebase. You just need to add your IDs and deploy!
