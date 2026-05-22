class TrendingNewsApp {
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
        this.currentCategory = "all";
        this.searchQuery = "";
        this.currentPage = 1;
        this.articlesPerPage = 6;
        this.elements = {};
        this.init();
    }

    init() {
        this.cacheElements();
        this.restoreStateFromUrl();
        this.bindEvents();
        this.syncControls();
        this.updateOverviewStats();
        this.renderPage({ syncUrl: false });
    }

    cacheElements() {
        this.elements.featuredArticle = document.getElementById("featuredArticle");
        this.elements.topStoriesList = document.getElementById("topStoriesList");
        this.elements.newsContainer = document.getElementById("newsContainer");
        this.elements.loadMoreBtn = document.getElementById("loadMoreBtn");
        this.elements.emptyState = document.getElementById("emptyState");
        this.elements.searchInput = document.getElementById("searchInput");
        this.elements.clearSearchBtn = document.getElementById("clearSearchBtn");
        this.elements.searchForm = document.getElementById("searchForm");
        this.elements.resultsSummary = document.getElementById("resultsSummary");
        this.elements.breakingText = document.getElementById("breakingText");
        this.elements.lastUpdated = document.getElementById("lastUpdated");
        this.elements.articleCount = document.getElementById("articleCount");
        this.elements.categoryCount = document.getElementById("categoryCount");
        this.elements.latestDate = document.getElementById("latestDate");
        this.elements.pageDescription = document.getElementById("pageDescription");
        this.elements.pageKeywords = document.getElementById("pageKeywords");
        this.elements.robotsMeta = document.getElementById("robotsMeta");
        this.elements.canonicalUrl = document.getElementById("canonicalUrl");
        this.elements.ogTitle = document.getElementById("ogTitle");
        this.elements.ogDescription = document.getElementById("ogDescription");
        this.elements.ogImage = document.getElementById("ogImage");
        this.elements.ogUrl = document.getElementById("ogUrl");
        this.elements.twitterTitle = document.getElementById("twitterTitle");
        this.elements.twitterDescription = document.getElementById("twitterDescription");
        this.elements.twitterImage = document.getElementById("twitterImage");
        this.elements.homeStructuredData = document.getElementById("homeStructuredData");
    }

    restoreStateFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const requestedCategory = params.get("category");
        const requestedQuery = params.get("q");
        const validCategories = new Set(["all", "celebrity", "games"]);

        if (requestedCategory && validCategories.has(requestedCategory)) {
            this.currentCategory = requestedCategory;
        }

        if (requestedQuery) {
            this.searchQuery = requestedQuery.trim().slice(0, 100);
        }
    }

    bindEvents() {
        document.querySelectorAll(".category-btn").forEach((button) => {
            button.addEventListener("click", () => {
                this.currentCategory = button.dataset.category;
                this.currentPage = 1;
                this.syncControls();
                this.renderPage({ syncUrl: true });
            });
        });

        if (this.elements.searchForm) {
            this.elements.searchForm.addEventListener("submit", (event) => {
                event.preventDefault();
                this.currentPage = 1;
                this.renderPage({ syncUrl: true });
            });
        }

        if (this.elements.searchInput) {
            this.elements.searchInput.addEventListener("input", (event) => {
                this.searchQuery = event.target.value.trim().slice(0, 100);
                this.currentPage = 1;
                this.syncControls();
                this.renderPage({ syncUrl: true });
            });
        }

        if (this.elements.clearSearchBtn) {
            this.elements.clearSearchBtn.addEventListener("click", () => {
                this.searchQuery = "";
                this.currentPage = 1;
                this.syncControls();
                this.renderPage({ syncUrl: true });

                if (this.elements.searchInput) {
                    this.elements.searchInput.focus();
                }
            });
        }

        if (this.elements.loadMoreBtn) {
            this.elements.loadMoreBtn.addEventListener("click", () => {
                this.currentPage += 1;
                this.renderFeed();
            });
        }
    }

    syncControls() {
        document.querySelectorAll(".category-btn").forEach((button) => {
            button.classList.toggle("active", button.dataset.category === this.currentCategory);
        });

        if (this.elements.searchInput) {
            this.elements.searchInput.value = this.searchQuery;
        }

        if (this.elements.clearSearchBtn) {
            this.elements.clearSearchBtn.hidden = this.searchQuery.length === 0;
        }
    }

    updateOverviewStats() {
        const uniqueCategories = new Set(this.allNews.map((article) => article.category));
        const newestArticle = this.allNews[0];

        if (this.elements.articleCount) {
            this.elements.articleCount.textContent = String(this.allNews.length);
        }

        if (this.elements.categoryCount) {
            this.elements.categoryCount.textContent = String(uniqueCategories.size);
        }

        if (this.elements.latestDate && newestArticle) {
            this.elements.latestDate.textContent = this.formatDate(newestArticle.date);
        }

        if (this.elements.lastUpdated && newestArticle) {
            this.elements.lastUpdated.textContent = `Updated ${this.formatDate(newestArticle.date)}`;
        }
    }

    getFilteredArticles() {
        return this.allNews.filter((article) => {
            const matchesCategory = this.currentCategory === "all" || article.category === this.currentCategory;
            const matchesSearch = this.searchQuery === "" || this.articleMatchesQuery(article, this.searchQuery);
            return matchesCategory && matchesSearch;
        });
    }

    articleMatchesQuery(article, query) {
        const searchTerm = query.toLowerCase();
        const fields = [
            article.title_en,
            article.title_hi,
            article.excerpt_en,
            article.excerpt_hi,
            article.full_content_en,
            article.full_content_hi,
            ...(article.keywords || [])
        ];

        return fields.some((value) => {
            return String(value).toLowerCase().includes(searchTerm);
        });
    }

    getFeaturedArticle(articles) {
        if (articles.length === 0) {
            return null;
        }

        return articles.find((article) => article.is_trending) || articles[0];
    }

    renderPage({ syncUrl = true } = {}) {
        const filteredArticles = this.getFilteredArticles();
        const featuredArticle = this.getFeaturedArticle(filteredArticles);
        const remainingArticles = filteredArticles.filter((article) => {
            return !featuredArticle || article.id !== featuredArticle.id;
        });

        this.currentFeedArticles = remainingArticles;
        this.currentFeaturedArticle = featuredArticle;

        this.renderBreakingBar(filteredArticles);
        this.renderFeatured(featuredArticle);
        this.renderTopStories(remainingArticles);
        this.renderResultsSummary(filteredArticles.length, featuredArticle);
        this.renderFeed();
        this.updateSeoState(featuredArticle, filteredArticles.length);
        this.updateStructuredData(featuredArticle, filteredArticles);

        if (syncUrl) {
            this.updateUrlState();
        }
    }

    renderBreakingBar(articles) {
        const source = articles.length > 0 ? articles : this.allNews;
        const headlines = source.slice(0, 4).map((article) => article.title_en);

        if (this.elements.breakingText) {
            this.elements.breakingText.textContent = headlines.join(" | ");
        }
    }

    renderFeatured(article) {
        if (!this.elements.featuredArticle) {
            return;
        }

        if (!article) {
            this.elements.featuredArticle.innerHTML = `
                <div class="lead-copy">
                    <p class="eyebrow">Nothing matched</p>
                    <h1>No featured story for this filter.</h1>
                    <p>Clear the search or switch categories to bring the todaytrendings feed back.</p>
                </div>
            `;
            return;
        }

        const category = this.getCategoryMeta(article.category);
        const excerpt = this.truncateText(article.excerpt_en, 185);

        this.elements.featuredArticle.innerHTML = `
            <a class="lead-link" href="detail.html?id=${article.id}">
                <div class="lead-visual">
                    <img class="lead-image" src="${this.escapeHtml(article.image)}" alt="${this.escapeHtml(article.title_en)}" loading="eager">
                </div>
                <div class="lead-copy">
                    <div>
                        <span class="story-pill">${category.label}</span>
                        <h1>${this.escapeHtml(article.title_en)}</h1>
                        <p>${this.escapeHtml(excerpt)}</p>
                    </div>

                    <div class="cta-row">
                        <div class="lead-meta">
                            <span class="meta-chip">${this.formatDate(article.date)}</span>
                            <span class="meta-chip">${this.escapeHtml(article.readTime)} read</span>
                        </div>
                        <span class="chip-link">Read full story</span>
                    </div>
                </div>
            </a>
        `;
    }

    renderTopStories(articles) {
        if (!this.elements.topStoriesList) {
            return;
        }

        const topStories = articles.slice(0, 4);

        if (topStories.length === 0) {
            this.elements.topStoriesList.innerHTML = `
                <li>
                    <div class="story-link">
                        <strong>No extra stories yet</strong>
                        <span>The featured story is currently the only match.</span>
                    </div>
                </li>
            `;
            return;
        }

        this.elements.topStoriesList.innerHTML = topStories.map((article) => {
            return `
                <li>
                    <a class="story-link" href="detail.html?id=${article.id}">
                        <strong>${this.escapeHtml(article.title_en)}</strong>
                        <span>${this.getCategoryMeta(article.category).label} / ${this.formatDate(article.date)}</span>
                    </a>
                </li>
            `;
        }).join("");
    }

    renderResultsSummary(totalMatches, featuredArticle) {
        if (!this.elements.resultsSummary) {
            return;
        }

        const categoryLabel = this.getCategoryMeta(this.currentCategory).label;
        const categoryCopy = this.currentCategory === "all" ? "all categories" : categoryLabel.toLowerCase();

        if (totalMatches === 0) {
            this.elements.resultsSummary.textContent = "No stories matched this search yet.";
            return;
        }

        if (this.searchQuery) {
            this.elements.resultsSummary.textContent = `${totalMatches} result${totalMatches === 1 ? "" : "s"} for "${this.searchQuery}" in ${categoryCopy}.`;
            return;
        }

        if (featuredArticle) {
            this.elements.resultsSummary.textContent = `${totalMatches} stories in ${categoryCopy}. The top match stays featured above.`;
        }
    }

    renderFeed() {
        if (!this.elements.newsContainer || !this.elements.loadMoreBtn || !this.elements.emptyState) {
            return;
        }

        const visibleArticles = this.currentFeedArticles.slice(0, this.currentPage * this.articlesPerPage);

        if (this.currentFeedArticles.length === 0) {
            this.elements.loadMoreBtn.hidden = true;

            if (this.currentFeaturedArticle) {
                this.elements.newsContainer.innerHTML = `
                    <div class="loading-state">Featured story matched. No additional feed stories are available for this selection.</div>
                `;
                this.elements.emptyState.classList.add("is-hidden");
                return;
            }

            this.elements.newsContainer.innerHTML = "";
            this.elements.emptyState.classList.remove("is-hidden");
            return;
        }

        this.elements.emptyState.classList.add("is-hidden");
        this.elements.newsContainer.innerHTML = visibleArticles.map((article) => {
            return this.createArticleCard(article);
        }).join("");
        this.elements.loadMoreBtn.hidden = visibleArticles.length >= this.currentFeedArticles.length;
    }

    createArticleCard(article) {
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
                        <p>${this.escapeHtml(this.truncateText(article.excerpt_en, 132))}</p>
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
    }

    updateUrlState() {
        const params = new URLSearchParams();

        if (this.currentCategory !== "all") {
            params.set("category", this.currentCategory);
        }

        if (this.searchQuery) {
            params.set("q", this.searchQuery);
        }

        const fileName = window.location.pathname.split("/").pop() || "index.html";
        const nextUrl = params.toString() ? `${fileName}?${params.toString()}` : fileName;
        window.history.replaceState({}, "", nextUrl);
    }

    updateSeoState(featuredArticle, totalMatches) {
        const baseUrl = this.siteConfig.url.replace(/\/$/, "");
        const categoryMeta = this.getCategoryMeta(this.currentCategory);
        const canonicalUrl = this.searchQuery
            ? (this.currentCategory === "all" ? `${baseUrl}/` : `${baseUrl}/?category=${this.currentCategory}`)
            : (this.currentCategory === "all" ? `${baseUrl}/` : `${baseUrl}/?category=${this.currentCategory}`);
        const socialUrl = this.buildCurrentSocialUrl(baseUrl);
        const title = this.buildPageTitle(categoryMeta);
        const description = this.buildPageDescription(categoryMeta, featuredArticle, totalMatches);
        const keywords = this.buildPageKeywords(categoryMeta, featuredArticle);
        const image = featuredArticle ? featuredArticle.image : "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=630&fit=crop";

        document.title = title;

        if (this.elements.pageDescription) {
            this.elements.pageDescription.content = description;
        }

        if (this.elements.pageKeywords) {
            this.elements.pageKeywords.content = keywords;
        }

        if (this.elements.robotsMeta) {
            this.elements.robotsMeta.content = this.searchQuery ? `noindex, follow, ${this.defaultRobots.split(", ").slice(2).join(", ")}` : this.defaultRobots;
        }

        if (this.elements.canonicalUrl) {
            this.elements.canonicalUrl.href = canonicalUrl;
        }

        if (this.elements.ogTitle) {
            this.elements.ogTitle.content = title;
        }

        if (this.elements.ogDescription) {
            this.elements.ogDescription.content = description;
        }

        if (this.elements.ogImage) {
            this.elements.ogImage.content = image;
        }

        if (this.elements.ogUrl) {
            this.elements.ogUrl.content = socialUrl;
        }

        if (this.elements.twitterTitle) {
            this.elements.twitterTitle.content = title;
        }

        if (this.elements.twitterDescription) {
            this.elements.twitterDescription.content = description;
        }

        if (this.elements.twitterImage) {
            this.elements.twitterImage.content = image;
        }
    }

    updateStructuredData(featuredArticle, filteredArticles) {
        if (!this.elements.homeStructuredData) {
            return;
        }

        const baseUrl = this.siteConfig.url.replace(/\/$/, "");
        const categoryMeta = this.getCategoryMeta(this.currentCategory);
        const collectionUrl = this.buildCurrentSocialUrl(baseUrl);
        const itemListElements = filteredArticles.slice(0, 8).map((article, index) => {
            return {
                "@type": "ListItem",
                position: index + 1,
                url: `${baseUrl}/detail.html?id=${article.id}`,
                name: article.title_en
            };
        });
        const graph = [
            {
                "@type": "Organization",
                "@id": `${baseUrl}/#organization`,
                name: this.siteConfig.displayName,
                url: baseUrl,
                email: this.siteConfig.email || "hello@todaytrendings.com",
                logo: `${baseUrl}/logo-192.png`
            },
            {
                "@type": "WebSite",
                "@id": `${baseUrl}/#website`,
                name: this.siteConfig.displayName,
                url: `${baseUrl}/`,
                publisher: {
                    "@id": `${baseUrl}/#organization`
                }
            },
            {
                "@type": "CollectionPage",
                "@id": `${collectionUrl}#webpage`,
                url: collectionUrl,
                name: this.buildPageTitle(categoryMeta),
                description: this.buildPageDescription(categoryMeta, featuredArticle, filteredArticles.length),
                isPartOf: {
                    "@id": `${baseUrl}/#website`
                },
                about: {
                    "@type": "Thing",
                    name: categoryMeta.label
                }
            }
        ];

        if (itemListElements.length > 0) {
            graph.push({
                "@type": "ItemList",
                name: `${categoryMeta.label} stories on ${this.siteConfig.displayName}`,
                itemListElement: itemListElements
            });
        }

        if (featuredArticle) {
            graph.push({
                "@type": "NewsArticle",
                headline: featuredArticle.title_en,
                description: featuredArticle.excerpt_en,
                image: featuredArticle.image,
                datePublished: featuredArticle.date,
                url: `${baseUrl}/detail.html?id=${featuredArticle.id}`,
                publisher: {
                    "@id": `${baseUrl}/#organization`
                }
            });
        }

        this.elements.homeStructuredData.textContent = JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph
        });
    }

    buildCurrentSocialUrl(baseUrl) {
        const params = new URLSearchParams();

        if (this.currentCategory !== "all") {
            params.set("category", this.currentCategory);
        }

        if (this.searchQuery) {
            params.set("q", this.searchQuery);
        }

        return params.toString() ? `${baseUrl}/?${params.toString()}` : `${baseUrl}/`;
    }

    buildPageTitle(categoryMeta) {
        if (this.searchQuery) {
            return `Search "${this.searchQuery}" | ${this.siteConfig.displayName}`;
        }

        if (this.currentCategory === "all") {
            return `${this.siteConfig.displayName} | Latest celebrity and games stories`;
        }

        return `${categoryMeta.label} news | ${this.siteConfig.displayName}`;
    }

    buildPageDescription(categoryMeta, featuredArticle, totalMatches) {
        if (this.searchQuery) {
            return `Search results for "${this.searchQuery}" on ${this.siteConfig.displayName}. ${totalMatches} matching stories are available across celebrity, games, and sports coverage.`;
        }

        if (featuredArticle) {
            return `${this.siteConfig.displayName} features ${categoryMeta.description}. Current lead story: ${featuredArticle.title_en}.`;
        }

        return `${this.siteConfig.displayName} covers celebrity, games, and sports stories with a clean layout and easy browsing flow.`;
    }

    buildPageKeywords(categoryMeta, featuredArticle) {
        const keywordSet = new Set([
            this.siteConfig.name,
            "trending news",
            "latest headlines",
            categoryMeta.label.toLowerCase(),
            "celebrity news",
            "games news",
            "sports updates"
        ]);

        if (featuredArticle) {
            featuredArticle.keywords.slice(0, 6).forEach((keyword) => keywordSet.add(String(keyword).toLowerCase()));
        }

        return [...keywordSet].join(", ");
    }

    getCategoryMeta(category) {
        const categoryMap = {
            all: {
                label: "All stories",
                description: "featured celebrity, games, and sports stories"
            },
            celebrity: {
                label: "Celebrity",
                description: "celebrity stories, entertainment updates, and viral personalities"
            },
            games: {
                label: "Games and sports",
                description: "games, esports, and sports headlines"
            }
        };

        return categoryMap[category] || categoryMap.all;
    }

    formatDate(dateString) {
        return new Intl.DateTimeFormat("en-US", {
            month: "short",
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
    new TrendingNewsApp();
});
