<!-- VISUAL GUIDE -->

# 🎨 Visual Site Structure & Guide

## 📱 Site Layout

```
╔════════════════════════════════════════════════╗
║           HEADER (Always Visible)              ║
║     🔥 TRENDING  |  Home  Celebrity  Games    ║
╠════════════════════════════════════════════════╣
║                                                 ║
║          ╔═══════════════════════════╗         ║
║          ║                           ║         ║
║          ║    HERO SECTION           ║         ║
║          ║  (Today's Trending)       ║         ║
║          ║                           ║         ║
║          ║  [Big Image]              ║         ║
║          ║  🌟 CELEBRITY             ║         ║
║          ║  Bollywood Star Spotted   ║         ║
║          ║  At Dubai Resort          ║         ║
║          ║  Lorem ipsum summary...   ║         ║
║          ║                           ║         ║
║          ║  [Read Full Story]        ║         ║
║          ╚═══════════════════════════╝         ║
║                                                 ║
╠════════════════════════════════════════════════╣
║                                                 ║
║  [All News] [🌟 Celebrity] [🎮 Games]         ║
║  FILTER BUTTONS                                ║
║                                                 ║
╠════════════════════════════════════════════════╣
║                                                 ║
║  ┌──────────┐  ┌──────────┐  ┌──────────┐    ║
║  │ [Image] │  │ [Image] │  │ [Image] │    ║
║  │IPL Final │  │ Pop Star │  │ Film Fest│    ║
║  │ Mumbai..│  │ Tour...  │  │ Record..│    ║
║  │Read More│  │Read More│  │Read More│    ║
║  └──────────┘  └──────────┘  └──────────┘    ║
║                                                 ║
║  ┌──────────┐  ┌──────────┐  ┌──────────┐    ║
║  │ [Image] │  │ [Image] │  │ [Image] │    ║
║  │ Tennis  │  │ Fest...  │  │ Gaming..│    ║
║  │ Legend..│  │ Lineup..│  │ $100M...│    ║
║  │Read More│  │Read More│  │Read More│    ║
║  └──────────┘  └──────────┘  └──────────┘    ║
║                                                 ║
║  NEWS CARDS (Grid Layout)                     ║
║                                                 ║
╠════════════════════════════════════════════════╣
║           FOOTER (Contact/Links)               ║
╚════════════════════════════════════════════════╝
```

---

## 🔀 User Journey

### **Scenario 1: First Time Visitor**

```
1. Opens site
   ↓
2. Sees HERO section with today's top news
   "Bollywood Icon Spotted in Dubai"
   (Big attractive image + headline + summary)
   ↓
3. Sees filter buttons (All/Celebrity/Games)
   ↓
4. Scrolls down to see more news cards
   ↓
5. Clicks on any article card
   ↓
6. Opens detail.html with FULL article content
   ↓
7. Sees "Read More →" links to related articles
```

### **Scenario 2: Regular Visitor (Next Day)**

```
1. Opens site again
   ↓
2. HERO section shows NEW trending news
   (You updated it in news-data.js)
   ↓
3. Old hero article now in cards below
   ↓
4. Reads full articles by clicking cards
```

### **Scenario 3: Mobile User**

```
1. Same as above but
   ↓
2. Layout stacks vertically
   ↓
3. Hero image smaller but still visible
   ↓
4. Cards display one per row
   ↓
5. Touch-friendly buttons
   ↓
6. Fast loading (optimized images)
```

---

## 📊 Data Flow

```
┌──────────────────────┐
│  news-data.js        │
│  (Your Data)         │
│                      │
│  {                   │
│    id: 1,            │
│    is_trending: true,│  ← This determines
│    title_en,         │     where article shows
│    title_hi,         │
│    ...               │
│  }                   │
└──────────────────────┘
        ↓
┌──────────────────────┐
│  script-new.js       │
│  (JavaScript)        │
│                      │
│  .find()             │
│  is_trending==true   │  ← Finds featured article
│                      │
│  .filter()           │
│  is_trending==false  │  ← Finds other articles
└──────────────────────┘
        ↓
┌──────────────────────┐
│  index-home.html     │
│  (Renders)           │
│                      │
│  Hero Section        │  ← Shows 1 article
│  News Cards          │  ← Shows 6-12 articles
│  Filters             │
└──────────────────────┘
        ↓
      WEBSITE LIVE! 🎉
```

---

## 🎯 How to Update

### **Every Day:**

**Step 1: Open `news-data.js`**
```javascript
NEWS_DATA = [
    {
        id: 1,                    ← Same article
        is_trending: true,        ← KEEP TRUE (featured)
        title_en: "UPDATE THIS",  ← NEW HEADLINE
        title_hi: "यह UPDATE करें", ← NEW HEADLINE
        ...
        date: "2026-05-22",       ← TODAY'S DATE
    },
    ...
]
```

**Step 2: Update these fields ONLY:**
- ✏️ `title_en` - English headline
- ✏️ `title_hi` - Hindi headline
- ✏️ `excerpt_en` - English summary
- ✏️ `excerpt_hi` - Hindi summary
- ✏️ `full_content_en` - Full English article
- ✏️ `full_content_hi` - Full Hindi article
- ✏️ `image` - Image URL
- ✏️ `date` - Today's date
- ✏️ `keywords` - SEO keywords

**KEEP SAME:**
- ❌ `id: 1` - Don't change
- ❌ `is_trending: true` - Keep true
- ❌ `category` - Unless changing category

**Step 3: Save (Ctrl + S)**

**Step 4: Refresh browser (F5)**

**Done!** ✅

---

## 🖼️ Image Placement

```
HERO SECTION (Top)
═══════════════════════════════════════════════════════════
        ┌─────────────────────────────────────┐
        │                                     │
        │          FEATURED IMAGE             │ 800x400px
        │      (Large, High Quality)          │
        │                                     │
        └─────────────────────────────────────┘
        "Bollywood Actor in Dubai Resort"
        
        Visible to ALL visitors
        Changes daily (when you update)


NEWS CARDS (Bottom)
═══════════════════════════════════════════════════════════
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│              │  │              │  │              │
│ CARD IMAGE   │  │ CARD IMAGE   │  │ CARD IMAGE   │
│ 400x300px    │  │ 400x300px    │  │ 400x300px    │
│ Thumbnail    │  │ Thumbnail    │  │ Thumbnail    │
│              │  │              │  │              │
└──────────────┘  └──────────────┘  └──────────────┘

Older news articles
Smaller images
Multiple articles shown
```

---

## 🎬 How Articles Move

### **Day 1 (22 May):**
```
news-data.js → id:1, is_trending: true
                    ↓
           Shows in HERO section (Big)
           
news-data.js → id:2-12, is_trending: false
                    ↓
           Show in CARDS section (Small)
```

### **Day 2 (23 May):**
```
You update id:1 with NEW news

news-data.js → id:1, is_trending: true
                    ↓
           Shows in HERO section (Big) ← NEW

Previous id:1 article can be:
Option A: Set is_trending: false
         ↓
         Moves to CARDS section (becomes small card)

Option B: Push down to id:2-12
         ↓
         Gets replaced/removed

CARDS always show id:2-12 only
```

---

## 🌍 Language System

### **English View (Default)**
```
Homepage:
- Title: "Bollywood Icon Spotted..."
- Summary: "A renowned actor was..."
- Category: "CELEBRITY"

Detail Page:
- Full content in English
- Meta tags in English
```

### **Hindi View (Ready)**
```
(Site automatically shows Hindi if configured)
- Title: "बॉलीवुड आइकन दुबई में..."
- Summary: "एक मशहूर अभिनेता..."
- Category: "सेलिब्रिटी"
```

**Current:** English primary
**Ready for:** Add Hindi language toggle (optional feature)

---

## 📈 Traffic Flow to Site

```
User searches Google
        ↓
"Bollywood actress Dubai" → Our article ranks
        ↓
User clicks search result
        ↓
Lands on index-home.html
        ↓
Sees HERO section (attractive)
        ↓
Reads headline + summary
        ↓
Clicks "Read Full Story"
        ↓
Opens detail.html?id=1
        ↓
Reads full article
        ↓
(Sees related articles)
        ↓
Click another article
        ↓
Back to homepage
        ↓
Repeat! 🔄
```

---

## 🔧 System Components

```
┌─────────────────────────────────────────┐
│  Frontend (What Users See)              │
├─────────────────────────────────────────┤
│  index-home.html                        │
│  detail.html                            │
│  styles-new.css                         │
└─────────────────────────────────────────┘
            ↑ Displays
            
┌─────────────────────────────────────────┐
│  Logic (How It Works)                   │
├─────────────────────────────────────────┤
│  script-new.js (Homepage logic)         │
│  script-detail.js (Article logic)       │
└─────────────────────────────────────────┘
            ↑ Reads
            
┌─────────────────────────────────────────┐
│  Data (Your Content)                    │
├─────────────────────────────────────────┤
│  news-data.js ⭐ EDIT THIS EVERY DAY   │
│  { id, title, content, image... }       │
└─────────────────────────────────────────┘
```

---

## 📱 Responsive Breakpoints

```
Desktop (1200px+)
═════════════════════════════════════════
┌─────────────────────────────────────────┐
│        Hero Section 2 columns           │
│   [Image] [Text]                        │
└─────────────────────────────────────────┘

Tablet (768px - 1199px)
═════════════════════════════════════════
┌─────────────────────────────────────────┐
│        Hero Section stacked             │
│   [Image]                               │
│   [Text]                                │
└─────────────────────────────────────────┘

Mobile (320px - 767px)
═════════════════════════════════════════
┌──────────────────┐
│  [Image]         │ (Full width)
│  [Text]          │
└──────────────────┘
  Single column
  Touch-friendly
```

---

## ✨ Quick Reference Card

**File to Edit:** `news-data.js`

**What to Change Daily:**
- [ ] title_en
- [ ] title_hi
- [ ] excerpt_en
- [ ] excerpt_hi
- [ ] full_content_en
- [ ] full_content_hi
- [ ] image URL
- [ ] date
- [ ] keywords

**What NOT to Change:**
- ❌ id
- ❌ is_trending (keep true for id:1)
- ❌ category (unless intentional)

**Save:** Ctrl + S
**Refresh:** F5
**Live:** Instant! ✅

---

**That's it! You now understand the complete site structure!** 🎉

Next: Start editing `news-data.js` to add your own trending news!
