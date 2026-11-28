# Skillora Website

> **Tagline:** Learn Skills. Build Your Future.  
> Responsive course discovery and lead-generation landing page.

---

## 📁 Project Structure

```text
skillora_website/
├── assets/
│   ├── styles.css        # Visual styling, responsive breakpoints & themes
│   └── script.js         # Course filter, search, lead modal & UTM capture
├── index.html            # Main website structure & content
├── README.md             # Project documentation & guidelines
├── robots.txt            # Search engine crawler instructions
├── sitemap.xml           # XML sitemap for SEO discovery
└── .gitignore            # Git ignore file
```

---

## 🚀 How to Run & Preview

### In Antigravity / VS Code
1. Open this folder in Antigravity or VS Code (**File** → **Open Folder** → `skillora_website`).
2. Open the built-in terminal (**`Ctrl + \``**) and start a local server:
   ```bash
   python -m http.server 8123
   ```
3. Open the preview:
   - Press `Ctrl + Shift + P`
   - Select **Simple Browser: Show**
   - Enter `http://localhost:8123/`

---

## 🧪 Testing the Lead Capture & UTM Tracking

1. Click **"Find your course"** or any **"Explore path ↗"** button.
2. Complete the form and submit your enquiry.
3. The demo enquiry is safely saved to the browser's `localStorage` under `skillora_demo_leads`.

### Optional UTM Parameter Test
Open the URL with marketing tracking parameters:
```text
http://localhost:8123/?utm_source=instagram&utm_medium=paid_social&utm_campaign=skillora_launch
```
When a lead is submitted, all UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) are saved with the lead record.

---

## ⚠️ Pre-Launch Checklist (Before Production)

- [ ] Connect a secure backend database/API endpoint (do not use client-side `localStorage` for live customer data).
- [ ] Replace placeholder email (`hello@skillora.example`) with your actual business email.
- [ ] Configure real Google Analytics 4 (GA4), Meta Pixel, or Google Tag Manager IDs with cookie consent banner.
- [ ] Add Privacy Policy, Terms of Service, and Refund Policy pages.
