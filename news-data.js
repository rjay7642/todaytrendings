// ============================================
// NEWS DATA - todaytrendings content with English
// ============================================
// CATEGORIES: 'celebrity' या 'games'
// is_trending: true = आज की top news (hero section में)
// is_trending: false = retired news (bottom cards में)

const SITE_CONFIG = {
    name: "todaytrendings",
    displayName: "todaytrendings",
    url: "https://todaytrendings.com",
    email: "hello@todaytrendings.com",
    adsEmail: "ads@todaytrendings.com"
};

const NEWS_DATA = [
    // ============================================
    // TODAY'S TRENDING (Top Hero Section)
    // ============================================
    {
        id: 1,
        title_en: "Bollywood Icon Spotted in Dubai Luxury Resort",
        title_hi: "बॉलीवुड आइकन दुबई के लग्जरी रिसॉर्ट में दिखे",
        excerpt_en: "A renowned Bollywood actor was recently photographed at an exclusive Dubai resort enjoying a luxurious vacation with family. The stunning resort features world-class amenities and has become a favorite destination for celebrities worldwide.",
        excerpt_hi: "एक मशहूर बॉलीवुड अभिनेता को दुबई के एक एक्सक्लूसिव रिसॉर्ट में परिवार के साथ छुट्टियाँ मनाते हुए देखा गया। यह रिसॉर्ट विश्व के सबसे लग्जरी रिसॉर्ट्स में से एक है।",
        full_content_en: "A renowned Bollywood actor was recently spotted enjoying a luxurious vacation at one of Dubai's most exclusive resorts. The celebrity was seen with their family, enjoying premium dining experiences and exclusive beach access. The resort, known for hosting A-list celebrities, offers world-class amenities including private villas, infinity pools, and Michelin-starred restaurants. This vacation has sparked interest among fans across social media platforms, with thousands of people sharing and discussing the celebrity's getaway. The actor has been known to prefer Dubai as a vacation destination, having visited multiple times in the past year.",
        full_content_hi: "एक मशहूर बॉलीवुड अभिनेता को दुबई के सबसे एक्सक्लूसिव रिसॉर्ट में परिवार के साथ छुट्टियाँ मनाते हुए देखा गया। यह रिसॉर्ट विश्व की A-list celebrities को होस्ट करने के लिए जाना जाता है। इस रिसॉर्ट में प्राइवेट विलास, इनफिनिटी पूल और मिशेलिन स्टार्ड रेस्टोरेंट हैं। इस खबर ने सोशल मीडिया पर लाखों लोगों का ध्यान आकर्षित किया है।",
        image: "https://images.unsplash.com/photo-1551958219-acbc608c6be4?w=800&h=400&fit=crop",
        category: "celebrity",
        date: "2026-05-22",
        readTime: "5 min",
        is_trending: true,
        keywords: ["Bollywood", "Dubai", "Celebrity", "Vacation", "Resort", "बॉलीवुड", "सेलिब्रिटी", "दुबई"]
    },
    
    // ============================================
    // RETIRED/ARCHIVED NEWS (Bottom Cards)
    // ============================================
    {
        id: 2,
        title_en: "IPL Semi-Final: Mumbai's Last-Minute Victory",
        title_hi: "IPL सेमी-फाइनल: मुंबई की आखिरी पल की जीत",
        excerpt_en: "Mumbai Indians secured a thrilling victory in the IPL semi-final with a stunning last-over comeback. The team's explosive batting and brilliant fielding led them to the finals.",
        excerpt_hi: "मुंबई इंडियन्स ने IPL सेमी-फाइनल में आखिरी ओवर में शानदार वापसी करके जीत दर्ज की। टीम के विस्फोटक बैटिंग और शानदार फील्डिंग से फाइनल में पहुंचे।",
        full_content_en: "In an electrifying IPL semi-final match, Mumbai Indians pulled off a dramatic last-over victory against their rivals. Chasing a challenging total, the batsmen played aggressive cricket in the final overs, hitting crucial boundaries. The turning point came in the 19th over when the captain hit three consecutive sixes. The bowlers earlier restricted the opposition to a modest total through brilliant death bowling. This victory marks Mumbai's entry into the IPL finals where they will face the other semi-final winner.",
        full_content_hi: "IPL सेमी-फाइनल के रोमांचक मुकाबले में मुंबई इंडियन्स ने आखिरी ओवर में नाटकीय जीत दर्ज की। लक्ष्य का पीछा करते हुए बल्लेबाजों ने आक्रामक क्रिकेट खेली। कप्तान ने 19वें ओवर में लगातार तीन छक्के लगाए। गेंदबाजों ने पहले विरोधियों को सीमित कुल तक रोका। यह जीत मुंबई को IPL फाइनल में ले गई।",
        image: "https://images.unsplash.com/photo-1624526267942-ab7cb9ae3e04?w=800&h=400&fit=crop",
        category: "games",
        date: "2026-05-21",
        readTime: "4 min",
        is_trending: false,
        keywords: ["IPL", "Cricket", "Mumbai", "Semi-final", "Games", "क्रिकेट", "मुंबई"]
    },
    {
        id: 3,
        title_en: "Hollywood Star Launches Digital Fashion Brand",
        title_hi: "हॉलीवुड स्टार ने डिजिटल फैशन ब्रांड लॉन्च किया",
        excerpt_en: "A renowned Hollywood actress has launched an innovative digital fashion brand targeting Gen Z consumers worldwide. The collection features sustainable and affordable trendy pieces.",
        excerpt_hi: "एक मशहूर हॉलीवुड अभिनेत्री ने Gen Z को टार्गेट करके एक डिजिटल फैशन ब्रांड लॉन्च किया। कलेक्शन में sustainable और affordable pieces हैं।",
        full_content_en: "In a strategic move to expand her entertainment empire, the Hollywood star has introduced a digital-first fashion brand aimed at younger audiences. The brand emphasizes sustainability and affordability, offering trendy pieces at accessible price points. The launch event attracted fashion influencers and celebrities from around the globe. Pre-launch sales exceeded expectations, with thousands of items sold within hours of the announcement. The brand plans to expand to multiple countries and introduce new collections quarterly.",
        full_content_hi: "हॉलीवुड की मशहूर अभिनेत्री ने अपने entertainment empire को बढ़ाते हुए एक नया डिजिटल फैशन ब्रांड लॉन्च किया। यह ब्रांड sustainability और affordability पर focus करता है। लॉन्च event में दुनिया भर के fashion influencers शामिल थे। प्री-लॉन्च बिक्री अपेक्षा से बहुत अधिक रही।",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
        category: "celebrity",
        date: "2026-05-20",
        readTime: "6 min",
        is_trending: false,
        keywords: ["Hollywood", "Fashion", "Celebrity", "Brand", "Sustainable", "सेलिब्रिटी", "फैशन"]
    },
    {
        id: 4,
        title_en: "World Gaming Championship: Record Prize Pool Announced",
        title_hi: "वर्ल्ड गेमिंग चैंपियनशिप: रिकॉर्ड प्राइज़ पूल घोषित",
        excerpt_en: "The international gaming community is buzzing as the world's largest e-sports championship announces a record-breaking prize pool of $50 million for the upcoming tournament.",
        excerpt_hi: "दुनिया की सबसे बड़ी e-sports चैंपियनशिप ने $50 मिलियन का रिकॉर्ड प्राइज़ पूल घोषित किया। दुनिया भर के गेमर्स इस tournament के लिए excited हैं।",
        full_content_en: "The international gaming community is abuzz with excitement as the world's premier e-sports championship announces an unprecedented prize pool of $50 million. This represents a significant increase from previous years and attracts top professional gamers from across the globe. The tournament will feature multiple popular games including DOTA 2, Counter-Strike, and League of Legends. Qualifying rounds will begin next month with teams from over 100 countries competing for their spot in the main event. Sponsorships from major tech giants ensure the tournament's success and credibility.",
        full_content_hi: "दुनिया की सबसे बड़ी e-sports चैंपियनशिप ने $50 मिलियन का unprecedented prize pool घोषित किया। यह tournament में दुनिया भर के top professional gamers participate करेंगे। qualifying rounds अगले महीने से शुरू होंगे। 100+ countries के teams इसमें हिस्सा लेंगे।",
        image: "https://images.unsplash.com/photo-1538481143235-5d630894a5fd?w=800&h=400&fit=crop",
        category: "games",
        date: "2026-05-19",
        readTime: "5 min",
        is_trending: false,
        keywords: ["Gaming", "E-sports", "Championship", "Tournament", "Prize", "गेमिंग", "खेल"]
    },
    {
        id: 5,
        title_en: "Pop Star Announces World Tour with Exclusive Dates",
        title_hi: "पॉप स्टार ने वर्ल्ड टूर की घोषणा की",
        excerpt_en: "A global pop sensation has announced a massive world tour featuring 80+ dates across five continents. Tickets will go on sale starting next week with VIP packages available.",
        excerpt_hi: "एक प्रसिद्ध पॉप सिंगर ने 80+ शहरों में वर्ल्ड टूर की घोषणा की। टिकट्स अगले हफ्ते से available होंगी।",
        full_content_en: "The international pop star has officially announced an ambitious world tour spanning five continents with 80+ confirmed dates. The tour will showcase hits from recent albums along with classic fan favorites. Major cities including New York, London, Tokyo, Sydney, and Dubai are confirmed on the tour schedule. Pre-sale for fan club members starts next week, with general public sales following shortly. State-of-the-art stage production and stunning visual effects are promised for each show.",
        full_content_hi: "प्रसिद्ध पॉप स्टार ने 80+ cities में world tour की announcement की। यह tour 5 continents में होगा। New York, London, Tokyo, Dubai जैसे major cities included हैं। Pre-sale next week से शुरू होगी।",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
        category: "celebrity",
        date: "2026-05-18",
        readTime: "4 min",
        is_trending: false,
        keywords: ["Music", "Celebrity", "Tour", "Concert", "Pop", "संगीत", "सेलिब्रिटी"]
    },
    {
        id: 6,
        title_en: "Tennis Legend Wins Grand Slam at 36",
        title_hi: "टेनिस लीजेंड ने 36 की उम्र में ग्रैंड स्लैम जीता",
        excerpt_en: "In an inspiring comeback story, a veteran tennis player has won the prestigious Grand Slam tournament, becoming the oldest champion in the sport's history.",
        excerpt_hi: "एक veteran tennis player ने 36 की उम्र में Grand Slam जीता। यह sport का सबसे बड़ा comeback story है।",
        full_content_en: "In a remarkable display of skill and determination, the legendary tennis player has clinched the Grand Slam title at the age of 36, setting a new record as the oldest champion in the tournament's history. This victory comes after a period of injuries and comebacks that tested both physical and mental resolve. The champion defeated younger rivals in thrilling matches throughout the tournament. The victory is being hailed as one of the greatest comebacks in sports history. Fans around the world celebrated the player's achievement on social media.",
        full_content_hi: "Veteran tennis player ने 36 साल की उम्र में Grand Slam जीता - सबसे उम्रदराज़ champion। यह injury के बाद उनकी शानदार वापसी है। उन्होंने tournament में younger players को हराया।",
        image: "https://images.unsplash.com/photo-1554071227-f6e25b5cb141?w=800&h=400&fit=crop",
        category: "games",
        date: "2026-05-17",
        readTime: "5 min",
        is_trending: false,
        keywords: ["Tennis", "Sports", "Grand Slam", "Champion", "Games", "खेल", "टेनिस"]
    },
    {
        id: 7,
        title_en: "Tech CEO Launches Philanthropic Initiative for Education",
        title_hi: "टेक CEO ने शिक्षा के लिए फिलान्थ्रॉपिक initiative शुरू की",
        excerpt_en: "A billionaire tech entrepreneur has announced a $1 billion initiative to provide quality education to underprivileged children worldwide through digital platforms.",
        excerpt_hi: "एक billionaire tech entrepreneur ने $1 billion की initiative से underprivileged बच्चों को शिक्षा देने का लक्ष्य रखा।",
        full_content_en: "A leading tech industry figure has launched an ambitious philanthropic initiative pledging $1 billion to provide quality education to millions of underprivileged children worldwide. The program utilizes advanced digital platforms and AI-powered personalized learning systems. The initiative will focus on STEM education and critical thinking skills development. Partnerships with educational institutions across 50+ countries have already been established. The CEO stated that education is the key to breaking cycles of poverty and creating global opportunities.",
        full_content_hi: "$1 billion की इस initiative से दुनिया भर के underprivileged बच्चों को advanced digital education मिलेगी। STEM education पर focus है। 50+ countries में partnerships हैं।",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
        category: "celebrity",
        date: "2026-05-16",
        readTime: "6 min",
        is_trending: false,
        keywords: ["Technology", "Celebrity", "Education", "Philanthropy", "Initiative", "तकनीक", "शिक्षा"]
    },
    {
        id: 8,
        title_en: "International Film Festival Announces Record Submissions",
        title_hi: "अंतर्राष्ट्रीय फिल्म फेस्टिवल ने रिकॉर्ड submissions की घोषणा की",
        excerpt_en: "The world's largest film festival has announced record-breaking submission numbers with over 5,000 films from 150+ countries competing for prestigious awards.",
        excerpt_hi: "दुनिया के सबसे बड़े film festival ने 5,000+ फिल्मों का record submission घोषित किया। 150+ countries से entries आई हैं।",
        full_content_en: "In a historic moment for cinema, the prestigious international film festival has announced that it received over 5,000 film submissions from more than 150 countries. This represents a 40% increase from the previous year and highlights the growing global interest in the festival. The competition will feature diverse categories including documentaries, animations, shorts, and feature films. Top submissions will be showcased during the festival's two-week run. Industry experts believe this record-breaking participation reflects the festival's growing international prestige and influence.",
        full_content_hi: "अंतर्राष्ट्रीय film festival को 5,000+ films मिलीं। यह पिछले साल से 40% ज्यादा है। 150+ देशों से entries आई हैं। Festival में documentaries, animations, shorts सब होंगी।",
        image: "https://images.unsplash.com/photo-1489599849228-ed56787ea45e?w=800&h=400&fit=crop",
        category: "celebrity",
        date: "2026-05-15",
        readTime: "4 min",
        is_trending: false,
        keywords: ["Film", "Festival", "Cinema", "Entertainment", "Movies", "फिल्म", "सिनेमा"]
    },
    {
        id: 9,
        title_en: "Football Championship Final Set for Record Attendance",
        title_hi: "फुटबॉल चैंपियनशिप फाइनल में रिकॉर्ड attendance की उम्मीद",
        excerpt_en: "The international football championship final is expected to break attendance records with over 120,000 fans expected to fill the stadium in the historic match-up.",
        excerpt_hi: "Football championship के final में 120,000+ fans की भीड़ की उम्मीद है। यह match इतिहास रचने वाला होगा।",
        full_content_en: "Organizers of the international football championship have confirmed that the final match will attract unprecedented attendance numbers, with over 120,000 spectators expected to fill the stadium. The two finalist teams, with legendary players and passionate fan bases, promise an electrifying encounter. Tickets have sold out in record time. International broadcasting partners will ensure the match reaches an estimated 2 billion viewers worldwide. Security measures have been enhanced to accommodate the massive crowd and ensure fan safety.",
        full_content_hi: "Football championship के final में 120,000+ spectators आएंगे - record attendance होगी। Tickets बिक चुकी हैं। दुनिया भर में 2 billion लोग देखेंगे। दोनों teams legendary players के साथ हैं।",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop",
        category: "games",
        date: "2026-05-14",
        readTime: "5 min",
        is_trending: false,
        keywords: ["Football", "Sports", "Championship", "Soccer", "Final", "फुटबॉल", "खेल"]
    },
    {
        id: 10,
        title_en: "Music Festival Lineup Breaks Records with A-List Artists",
        title_hi: "संगीत festival की lineup में world के बड़े artists",
        excerpt_en: "A major music festival has announced its most star-studded lineup ever, featuring over 150 international and local artists performing across multiple stages.",
        excerpt_hi: "एक बड़े music festival ने 150+ artists की lineup announce की। दुनिया के top singers आएंगे।",
        full_content_en: "Music fans around the world are thrilled as a major international music festival has unveiled its most impressive lineup in history. Featuring over 150 artists spanning multiple genres, the festival promises three days of non-stop entertainment. The lineup includes Grammy-winning artists, emerging talents, and local legends. Multiple stages will host simultaneous performances, ensuring fans have access to their favorite music throughout the festival. Early bird tickets have already sold out, with organizers planning to expand capacity for general admission.",
        full_content_hi: "एक बड़े music festival ने अपनी सबसे शानदार lineup announce की है। 150+ artists perform करेंगे - Grammy winners, emerging talents सब होंगे। Festival 3 दिन के लिए है। Multiple stages होंगे।",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
        category: "celebrity",
        date: "2026-05-13",
        readTime: "4 min",
        is_trending: false,
        keywords: ["Music", "Festival", "Concert", "Entertainment", "Artists", "संगीत", "त्योहार"]
    },
    {
        id: 11,
        title_en: "Mobile Gaming Tournament Reaches $100 Million Prize Pool",
        title_hi: "Mobile gaming tournament में $100 मिलियन का prize pool",
        excerpt_en: "The world's largest mobile gaming tournament has announced a $100 million prize pool, making it the most lucrative esports competition ever organized.",
        excerpt_hi: "$100 million का prize pool - यह सबसे बड़ा mobile gaming tournament है।",
        full_content_en: "In a groundbreaking announcement, the world's premier mobile gaming tournament has revealed a staggering $100 million prize pool for this year's competition. This unprecedented amount makes it the most lucrative esports event in history. Professional gamers from over 100 countries are already registering their teams. The tournament will feature popular mobile games with millions of players worldwide. Sponsorships from major technology companies have enabled this record-breaking investment in competitive mobile gaming. Qualifying tournaments are set to begin next month.",
        full_content_hi: "Mobile gaming tournament का $100 मिलियन prize pool announce हुआ - सबसे बड़ा tournament है। 100+ countries से teams आएंगे। Qualifying rounds अगले महीने start होंगे।",
        image: "https://images.unsplash.com/photo-1538481143235-5d630894a5fd?w=800&h=400&fit=crop",
        category: "games",
        date: "2026-05-12",
        readTime: "5 min",
        is_trending: false,
        keywords: ["Gaming", "Mobile", "Tournament", "Esports", "Prize", "गेमिंग", "टूर्नामेंट"]
    },
    {
        id: 12,
        title_en: "Olympic Games Preparations Enter Final Phase",
        title_hi: "ओलिंपिक गेम्स की तैयारी अंतिम चरण में",
        excerpt_en: "Host city officials confirm that preparations for the upcoming Olympic Games are proceeding smoothly, with all venues set to be completed ahead of schedule.",
        excerpt_hi: "ओलिंपिक गेम्स की सभी venues समय से पहले तैयार हो जाएंगी।",
        full_content_en: "With just months away from the opening ceremony, host city officials have confirmed that all Olympic venues and infrastructure projects are on track for completion ahead of schedule. The organizing committee has invested heavily in state-of-the-art facilities for athletes and spectators. Security measures and transportation networks are being finalized. Athletes from over 200 countries are preparing for the global sporting event. The Olympics are expected to attract billions of viewers worldwide and boost the local economy significantly.",
        full_content_hi: "ओलिंपिक की तैयारी समय से पहले पूरी हो रही है। सभी venues तैयार हो गए हैं। 200+ countries से athletes आएंगे। दुनिया भर में billion लोग देखेंगे।",
        image: "https://images.unsplash.com/photo-1516321812556-2e48a5ae2df4?w=800&h=400&fit=crop",
        category: "games",
        date: "2026-05-11",
        readTime: "6 min",
        is_trending: false,
        keywords: ["Olympics", "Sports", "Games", "Athletes", "International", "ओलिंपिक", "खेल"]
    }
];

// ============================================
// डेटा जोड़ने के निर्देश:
// ============================================
/*
नई खबर जोड़ने के लिए नीचे दिए गए प्रारूप का उपयोग करें:

{
    id: अगला नंबर,
    title: "खबर का शीर्षक",
    excerpt: "खबर का संक्षिप्त विवरण (100 शब्द तक)",
    image: "इमेज का URL या पथ",
    category: "भारत" | "विश्व" | "टेकनोलॉजी" | "खेल" | "व्यवसाय",
    date: "YYYY-MM-DD",
    readTime: "X मिनट",
    keywords: ["keyword1", "keyword2", "keyword3", ...] // SEO के लिए महत्वपूर्ण
}
*/
