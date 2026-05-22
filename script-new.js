// ============================================
// HOMEPAGE SCRIPT - Trending News
// ============================================

class TrendingNewsHome {
    constructor() {
        this.lang = 'en'; // 'en' or 'hi'
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderHeroSection();
        this.renderNewsCards();
    }

    setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterNews(e));
        });
    }

    renderHeroSection() {
        // Find today's trending (is_trending = true)
        const trendingArticle = NEWS_DATA.find(article => article.is_trending === true);
        
        if (!trendingArticle) return;

        const title = this.lang === 'en' ? trendingArticle.title_en : trendingArticle.title_hi;
        const excerpt = this.lang === 'en' ? trendingArticle.excerpt_en : trendingArticle.excerpt_hi;
        const categoryEmoji = trendingArticle.category === 'celebrity' ? '🌟' : '🎮';

        const heroHTML = `
            <div class="hero-image-wrapper">
                <img src="${trendingArticle.image}" alt="${title}" class="hero-image" loading="lazy">
                <div class="hero-overlay"></div>
            </div>
            <div class="hero-text">
                <span class="hero-badge">${categoryEmoji} ${trendingArticle.category.toUpperCase()}</span>
                <h1>${title}</h1>
                <p>${excerpt}</p>
                <div class="hero-meta">
                    <span class="meta-item">📅 ${this.formatDate(trendingArticle.date)}</span>
                    <span class="meta-item">⏱️ ${trendingArticle.readTime}</span>
                </div>
                <button class="hero-cta" onclick="window.location.href='detail.html?id=${trendingArticle.id}'">
                    Read Full Story →
                </button>
            </div>
        `;

        document.getElementById('heroContent').innerHTML = heroHTML;
    }

    renderNewsCards() {
        // Get retired/archive news (is_trending = false)
        let articles = NEWS_DATA.filter(article => article.is_trending === false);

        // Apply category filter
        if (this.currentFilter !== 'all') {
            articles = articles.filter(article => article.category === this.currentFilter);
        }

        const cardsHTML = articles.map(article => {
            const title = this.lang === 'en' ? article.title_en : article.title_hi;
            const excerpt = this.lang === 'en' ? article.excerpt_en : article.excerpt_hi;
            const categoryEmoji = article.category === 'celebrity' ? '🌟' : '🎮';
            const categoryLabel = this.lang === 'en' 
                ? (article.category === 'celebrity' ? 'Celebrity' : 'Games & Sports')
                : (article.category === 'celebrity' ? 'सेलिब्रिटी' : 'खेल & स्पोर्ट्स');

            return `
                <div class="news-card">
                    <img src="${article.image}" alt="${title}" class="news-card-image" loading="lazy">
                    <div class="news-card-body">
                        <span class="card-category">${categoryEmoji} ${categoryLabel}</span>
                        <h3 class="card-title">${title}</h3>
                        <p class="card-excerpt">${excerpt}</p>
                        <div class="card-footer">
                            <span>📅 ${this.formatDate(article.date)}</span>
                            <a href="detail.html?id=${article.id}" class="read-link">Read More →</a>
                        </div>
                    </div>
                    <!-- Hidden Keywords for SEO -->
                    <div class="article-keywords" data-keywords="${article.keywords.join(', ')}"></div>
                </div>
            `;
        }).join('');

        document.getElementById('newsContainer').innerHTML = cardsHTML || 
            '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No articles found in this category.</p>';
    }

    filterNews(event) {
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        // Update filter and re-render
        this.currentFilter = event.target.dataset.category;
        this.renderNewsCards();

        // Smooth scroll to news section
        document.querySelector('.news-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new TrendingNewsHome();
});

// JSON-LD Schema for Homepage
window.addEventListener('load', () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "NewsMediaOrganization",
        "name": "Trending News",
        "url": "https://trendingnews.com",
        "description": "Latest trending news about celebrities and games worldwide",
        "sameAs": [
            "https://www.facebook.com/trendingnews",
            "https://twitter.com/trendingnews"
        ]
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.textContent = JSON.stringify(schema);
    document.head.appendChild(scriptTag);
});
