<!-- QUICK UPDATE GUIDE -->

# 🚀 Trending News - Quick Update Guide

## 📁 File Structure

```
trending/
├── index-home.html       ← MAIN PAGE (Open this!)
├── detail.html           ← Article detail page (auto-generated)
├── news-data.js          ← ⭐ EDIT THIS TO ADD NEWS
├── script-new.js         ← Homepage logic
├── script-detail.js      ← Detail page logic
├── styles-new.css        ← All styling & animations
└── ...other files
```

---

## ⚡ How to Use?

### **Step 1: Start the Site**
```bash
# Option A: Direct open
Open 'index-home.html' in browser

# Option B: Local server (Better)
cd c:\Users\hi\Desktop\trending
python -m http.server 8000
# Go to http://localhost:8000/index-home.html
```

---

## 📰 **How to Add Daily News?**

### **Option 1: Quick Add (Fastest) ⚡**

Open `news-data.js` and add your news like this:

```javascript
{
    id: 8,
    title_en: "Your English Headline Here",
    title_hi: "आपकी हिंदी हेडलाइन यहाँ",
    excerpt_en: "English summary (100 words max)",
    excerpt_hi: "हिंदी सारांश",
    full_content_en: "Full English article content... Long detailed text here",
    full_content_hi: "पूरा हिंदी लेख... विस्तृत पाठ यहाँ",
    image: "https://image-url.jpg",
    category: "celebrity",  // OR "games"
    date: "2026-05-22",
    readTime: "5 min",
    is_trending: false,  // true = दिखे hero में, false = bottom cards में
    keywords: ["keyword1", "keyword2", "keyword3"]
}
```

### **Option 2: Make Article Today's Trending** 🔥

```javascript
is_trending: true   // यह today की featured news होगी
```

---

## 🎯 **Complete Daily Update Process**

### **Morning: Add Breaking News**

1. Open `news-data.js`
2. Change one article's `is_trending: true`
3. Add new details (title, content, image link)
4. Save file
5. Refresh website - **Done!** ✅

**Example:**
```javascript
{
    id: 1,
    title_en: "Bollywood Star's Secret Wedding Revealed",
    title_hi: "बॉलीवुड स्टार की गुप्त शादी का खुलासा",
    excerpt_en: "A famous Bollywood actor got married in a private ceremony...",
    excerpt_hi: "एक प्रसिद्ध बॉलीवुड अभिनेता ने निजी समारोह में शादी की...",
    full_content_en: "Latest update... Complete story here...",
    full_content_hi: "नवीनतम अपडेट... पूरी खबर यहाँ...",
    image: "https://images.unsplash.com/photo-xxx?w=800&h=400&fit=crop",
    category: "celebrity",
    date: "2026-05-22",
    readTime: "4 min",
    is_trending: true,  // ⭐ यह featured होगी
    keywords: ["Bollywood", "Wedding", "Celebrity", "शादी", "सेलिब्रिटी"]
}
```

---

## 📊 **Current Structure**

### **Categories Available:**
- ✅ `"celebrity"` - Bollywood, Hollywood, celebrities
- ✅ `"games"` - IPL, sports, gaming, esports

### **What Each Field Does:**

| Field | Purpose | Example |
|---|---|---|
| `id` | Unique number | `1, 2, 3...` |
| `title_en` | English headline | "Cricket Match Result" |
| `title_hi` | Hindi headline | "क्रिकेट मैच का नतीजा" |
| `excerpt_en` | English summary | "50-100 words" |
| `excerpt_hi` | Hindi summary | "50-100 शब्द" |
| `full_content_en` | Full English article | Long text |
| `full_content_hi` | Full Hindi article | लंबा टेक्स्ट |
| `image` | Image URL | "https://..." |
| `category` | Type | "celebrity" या "games" |
| `date` | YYYY-MM-DD | "2026-05-22" |
| `readTime` | Reading duration | "5 min" |
| `is_trending` | Feature on top? | `true` या `false` |
| `keywords` | Hidden SEO words | `["word1", "word2"]` |

---

## 🖼️ **Image Links (Free Sources)**

```
✅ Unsplash: https://unsplash.com
✅ Pexels: https://pexels.com
✅ Pixabay: https://pixabay.com
✅ Unsplash Search: https://images.unsplash.com/photo-ID?w=800&h=400&fit=crop
```

**Quick format:**
```
https://images.unsplash.com/photo-1234567890?w=800&h=400&fit=crop
```

---

## 🌍 **International Audience Setup**

Site is already:
- ✅ English + Hindi bilingual
- ✅ SEO optimized for Google
- ✅ Mobile responsive
- ✅ Fast loading (< 3 seconds)

---

## 🔍 **Hidden Keywords (SEO)**

Keywords में डालें:
```javascript
keywords: [
    "main keyword",           // Primary
    "long tail keyword",       // Secondary
    "related keyword",         // LSI
    "synonym keyword",         // Alternative
    "English keyword",         // International
    "हिंदी कीवर्ड"            // Hindi variant
]
```

**ये keywords:**
- दिखते नहीं हैं (users को invisible)
- Google को दिखते हैं (SEO में काम करते हैं)
- Ranking में मदद करते हैं

---

## 📱 **How It Looks**

```
┌─────────────────────────────────┐
│         🔥 TRENDING             │  ← Header
├─────────────────────────────────┤
│  ╔═════════════════════════╗    │
│  ║   BIG HERO IMAGE        ║    │
│  ║   TODAY'S TRENDING      ║    │
│  ║   NEWS + TEXT           ║    │
│  ╚═════════════════════════╝    │  ← is_trending: true
├─────────────────────────────────┤
│  [All] [🌟 Celebrity] [🎮 Games] │  ← Filters
├─────────────────────────────────┤
│  ┌──────┐  ┌──────┐  ┌──────┐   │
│  │ Card │  │ Card │  │ Card │   │
│  │      │  │      │  │      │   │
│  └──────┘  └──────┘  └──────┘   │  ← is_trending: false
│                                  │
│  ┌──────┐  ┌──────┐  ┌──────┐   │
│  │ Card │  │ Card │  │ Card │   │
│  └──────┘  └──────┘  └──────┘   │
└─────────────────────────────────┘
```

---

## ✅ **Daily Checklist**

- [ ] Open `news-data.js`
- [ ] Find today's trending article (or add new one)
- [ ] Set `is_trending: true` for today's news
- [ ] Add headline (English + Hindi)
- [ ] Add summary (100 words)
- [ ] Add full content (1000+ words)
- [ ] Add image URL
- [ ] Set category (celebrity or games)
- [ ] Add keywords
- [ ] Update date
- [ ] Save file
- [ ] Refresh browser
- [ ] Click article to verify detail page

---

## 🎨 **Customize Colors**

Edit `styles-new.css`:

```css
:root {
    --primary-color: #ff6b35;      /* Orange - change this */
    --secondary-color: #004e89;    /* Blue */
    --accent-color: #f77f00;       /* Gold */
    /* ... etc */
}
```

---

## 🔗 **How Links Work**

- **Homepage:** `index-home.html`
- **Article Detail:** `detail.html?id=1` (auto-generated)
- **Click "Read More"** → Opens detail page with full content

---

## 🚀 **Deploy (Free Hosting)**

### **Option 1: Netlify**
```
1. Go to netlify.com
2. Drag & drop 'trending' folder
3. Done! Your site is live
```

### **Option 2: Vercel**
```
1. Go to vercel.com
2. Import project
3. Deploy
```

### **Option 3: GitHub Pages**
```
1. Push to GitHub
2. Enable Pages in settings
3. Free hosting!
```

---

## 📈 **Track Performance**

- Google Search Console: https://search.google.com/search-console
- Google Analytics: https://analytics.google.com
- PageSpeed: https://pagespeed.web.dev

---

## 💡 **Pro Tips**

✅ **Add news at same time daily** (Google likes consistency)  
✅ **Use catchy headlines** (affects clicks)  
✅ **Add quality images** (affects engagement)  
✅ **Keywords must be natural** (avoid stuffing)  
✅ **Update every day** (improves ranking)  
✅ **Share on social media** (increases traffic)

---

## 🆘 **Troubleshooting**

**Q: Page not loading?**
A: Check if Python server is running: `python -m http.server 8000`

**Q: Images not showing?**
A: Verify image URL is correct (must start with https://)

**Q: Article not appearing?**
A: Check `id` is unique, `date` is correct format

**Q: Search console not indexing?**
A: Submit sitemap in Google Search Console

---

## 📞 **Need Help?**

- Check `news-data.js` comments
- Review existing entries as template
- Test in browser before deploying
- Check browser console for errors (F12)

---

**Start adding news now! 🎉**

Edit `news-data.js` → Save → Refresh browser → Done!
