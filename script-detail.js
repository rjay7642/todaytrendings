class TrendingNewsDetail {
    constructor() {
        this.siteConfig = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {
            name: "todaytrendings",
            displayName: "todaytrendings",
            url: "https://todaytrendings.com"
        };
        this.defaultRobots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
        this.allNews = [...NEWS_DATA].sort((first, second) => {
            return new Date(second.date) - new Date(first.date);
        });
        this.articleId = Number(new URLSearchParams(window.location.search).get("id"));
        this.article = this.allNews.find((item) => item.id === this.articleId) || null;
        this.elements = {
            articleContent: document.getElementById("articleContent"),
            relatedContainer: document.getElementById("relatedContainer"),
            metaDescription: document.getElementById("metaDescription"),
            metaKeywords: document.getElementById("metaKeywords"),
            robotsMeta: document.getElementById("robotsMeta"),
            canonicalUrl: document.getElementById("canonicalUrl"),
            ogTitle: document.getElementById("ogTitle"),
            ogDescription: document.getElementById("ogDescription"),
            ogImage: document.getElementById("ogImage"),
            ogUrl: document.getElementById("ogUrl"),
            twitterTitle: document.getElementById("twitterTitle"),
            twitterDescription: document.getElementById("twitterDescription"),
            twitterImage: document.getElementById("twitterImage"),
            articlePublished: document.getElementById("articlePublished"),
            articleModified: document.getElementById("articleModified"),
            articleSection: document.getElementById("articleSection"),
            articleStructuredData: document.getElementById("articleStructuredData")
        };
        this.init();
    }

    init() {
        if (!this.article) {
            this.renderNotFound();
            this.updateMissingSeo();
            return;
        }

        this.renderArticle();
        this.renderRelated();
        this.updateMeta();
        this.updateStructuredData();
    }

    renderNotFound() {
        if (this.elements.articleContent) {
            this.elements.articleContent.innerHTML = `
                <div class="detail-empty">
                    <div class="empty-state">
                        <p class="eyebrow">Article missing</p>
                        <h3>That story could not be found.</h3>
                        <p>The link may be old, or the article id may not exist anymore.</p>
                        <p class="empty-state-action">
                            <a class="chip-link" href="index.html">Return to homepage</a>
                        </p>
                    </div>
                </div>
            `;
        }

        if (this.elements.relatedContainer) {
            this.elements.relatedContainer.innerHTML = "";
        }
    }

    renderArticle() {
        if (!this.elements.articleContent) {
            return;
        }

        const category = this.getCategoryMeta(this.article.category);
        const paragraphs = this.buildParagraphs(this.article.full_content_en);
        const keywordChips = this.article.keywords.map((keyword) => {
            return `<span class="tag-chip">${this.escapeHtml(keyword)}</span>`;
        }).join("");

        this.elements.articleContent.innerHTML = `
            <nav class="breadcrumb" aria-label="Breadcrumb">
                <a href="index.html">Home</a>
                <span>/</span>
                <a href="index.html?category=${this.article.category}#storiesSection">${category.label}</a>
                <span>/</span>
                <span aria-current="page">Current story</span>
            </nav>

            <a href="index.html#storiesSection" class="back-link">Back to homepage</a>

            <article>
                <div class="article-hero">
                    <div class="article-copy-shell">
                        <p class="eyebrow">Full story</p>
                        <span class="story-pill">${category.label}</span>
                        <h1 class="article-title">${this.escapeHtml(this.article.title_en)}</h1>
                        <p class="article-standfirst">${this.escapeHtml(this.article.excerpt_en)}</p>
                        <div class="article-meta">
                            <span class="meta-chip">${this.formatDate(this.article.date)}</span>
                            <span class="meta-chip">${this.escapeHtml(this.article.readTime)} read</span>
                            <span class="meta-chip">${category.label}</span>
                        </div>
                        <div class="tag-row">${keywordChips}</div>
                    </div>

                    <div class="article-image-shell">
                        <img src="${this.escapeHtml(this.article.image)}" alt="${this.escapeHtml(this.article.title_en)}" loading="eager">
                    </div>
                </div>

                <div class="article-body">
                    ${paragraphs.map((paragraph) => `<p>${this.escapeHtml(paragraph)}</p>`).join("")}
                </div>
            </article>
        `;
    }

    renderRelated() {
        if (!this.elements.relatedContainer) {
            return;
        }

        const sameCategory = this.allNews.filter((article) => {
            return article.id !== this.article.id && article.category === this.article.category;
        });
        const fallback = this.allNews.filter((article) => {
            return article.id !== this.article.id && article.category !== this.article.category;
        });
        const relatedArticles = [...sameCategory, ...fallback].slice(0, 3);

        if (relatedArticles.length === 0) {
            this.elements.relatedContainer.innerHTML = `
                <div class="loading-state">No related stories available right now.</div>
            `;
            return;
        }

        this.elements.relatedContainer.innerHTML = relatedArticles.map((article) => {
            const category = this.getCategoryMeta(article.category);

            return `
                <article class="article-card">
                    <a class="article-card-link" href="detail.html?id=${article.id}">
                        <div class="article-image-wrap">
                            <img class="article-image" src="${this.escapeHtml(article.image)}" alt="${this.escapeHtml(article.title_en)}" loading="lazy">
                        </div>
                        <div class="article-copy">
                            <span class="story-pill">${category.label}</span>
                            <h3>${this.escapeHtml(this.truncateText(article.title_en, 82))}</h3>
                            <p>${this.escapeHtml(this.truncateText(article.excerpt_en, 126))}</p>
                            <div class="article-footer">
                                <div class="footer-meta">
                                    <span>${this.formatDate(article.date)}</span>
                                    <span>${this.escapeHtml(article.readTime)}</span>
                                </div>
                                <span class="footer-action">Open story</span>
                            </div>
                        </div>
                    </a>
                </article>
            `;
        }).join("");
    }

    updateMissingSeo() {
        const baseUrl = this.siteConfig.url.replace(/\/$/, "");

        document.title = `Story not found | ${this.siteConfig.displayName}`;

        if (this.elements.metaDescription) {
            this.elements.metaDescription.content = "The requested story could not be found on todaytrendings.";
        }

        if (this.elements.robotsMeta) {
            this.elements.robotsMeta.content = "noindex, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
        }

        if (this.elements.canonicalUrl) {
            this.elements.canonicalUrl.href = `${baseUrl}/`;
        }
    }

    updateMeta() {
        const baseUrl = this.siteConfig.url.replace(/\/$/, "");
        const category = this.getCategoryMeta(this.article.category);
        const articleUrl = `${baseUrl}/detail.html?id=${this.article.id}`;
        const title = `${this.article.title_en} | ${this.siteConfig.displayName}`;
        const description = this.article.excerpt_en;
        const keywords = [
            this.siteConfig.name,
            category.label.toLowerCase(),
            ...this.article.keywords.map((keyword) => String(keyword).toLowerCase())
        ].join(", ");

        document.title = title;

        if (this.elements.metaDescription) {
            this.elements.metaDescription.content = description;
        }

        if (this.elements.metaKeywords) {
            this.elements.metaKeywords.content = keywords;
        }

        if (this.elements.robotsMeta) {
            this.elements.robotsMeta.content = this.defaultRobots;
        }

        if (this.elements.canonicalUrl) {
            this.elements.canonicalUrl.href = articleUrl;
        }

        if (this.elements.ogTitle) {
            this.elements.ogTitle.content = title;
        }

        if (this.elements.ogDescription) {
            this.elements.ogDescription.content = description;
        }

        if (this.elements.ogImage) {
            this.elements.ogImage.content = this.article.image;
        }

        if (this.elements.ogUrl) {
            this.elements.ogUrl.content = articleUrl;
        }

        if (this.elements.twitterTitle) {
            this.elements.twitterTitle.content = title;
        }

        if (this.elements.twitterDescription) {
            this.elements.twitterDescription.content = description;
        }

        if (this.elements.twitterImage) {
            this.elements.twitterImage.content = this.article.image;
        }

        if (this.elements.articlePublished) {
            this.elements.articlePublished.content = this.article.date;
        }

        if (this.elements.articleModified) {
            this.elements.articleModified.content = this.article.date;
        }

        if (this.elements.articleSection) {
            this.elements.articleSection.content = category.label;
        }
    }

    updateStructuredData() {
        if (!this.elements.articleStructuredData) {
            return;
        }

        const baseUrl = this.siteConfig.url.replace(/\/$/, "");
        const category = this.getCategoryMeta(this.article.category);
        const articleUrl = `${baseUrl}/detail.html?id=${this.article.id}`;
        const breadcrumbCategoryUrl = `${baseUrl}/?category=${this.article.category}`;
        const schema = {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Organization",
                    "@id": `${baseUrl}/#organization`,
                    name: this.siteConfig.displayName,
                    url: baseUrl,
                    email: this.siteConfig.email || "hello@todaytrendings.com",
                    logo: `${baseUrl}/logo-192.png`
                },
                {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                        {
                            "@type": "ListItem",
                            position: 1,
                            name: "Home",
                            item: `${baseUrl}/`
                        },
                        {
                            "@type": "ListItem",
                            position: 2,
                            name: category.label,
                            item: breadcrumbCategoryUrl
                        },
                        {
                            "@type": "ListItem",
                            position: 3,
                            name: this.article.title_en,
                            item: articleUrl
                        }
                    ]
                },
                {
                    "@type": "NewsArticle",
                    headline: this.article.title_en,
                    description: this.article.excerpt_en,
                    image: this.article.image,
                    datePublished: this.article.date,
                    dateModified: this.article.date,
                    mainEntityOfPage: articleUrl,
                    articleSection: category.label,
                    keywords: this.article.keywords.join(", "),
                    publisher: {
                        "@id": `${baseUrl}/#organization`
                    }
                }
            ]
        };

        this.elements.articleStructuredData.textContent = JSON.stringify(schema);
    }

    buildParagraphs(text) {
        const sentences = String(text).match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [String(text)];
        const paragraphs = [];

        for (let index = 0; index < sentences.length; index += 2) {
            paragraphs.push(sentences.slice(index, index + 2).join(" ").trim());
        }

        return paragraphs;
    }

    getCategoryMeta(category) {
        const categoryMap = {
            celebrity: { label: "Celebrity" },
            games: { label: "Games and sports" }
        };

        return categoryMap[category] || { label: "Story" };
    }

    formatDate(dateString) {
        return new Intl.DateTimeFormat("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        }).format(new Date(dateString));
    }

    truncateText(text, maxLength) {
        if (text.length <= maxLength) {
            return text;
        }

        return `${text.slice(0, maxLength).trim()}...`;
    }

    escapeHtml(text) {
        return String(text)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll("\"", "&quot;")
            .replaceAll("'", "&#39;");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new TrendingNewsDetail();
});
