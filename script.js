// Facebook Post Analyzer - JavaScript Functionality
class FacebookPostAnalyzer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.setupValidation();
    }

    initializeElements() {
        // Input elements
        this.postUrlInput = document.getElementById('postUrl');
        this.analyzeBtn = document.getElementById('analyzeBtn');
        this.btnText = document.getElementById('btnText');
        this.btnLoader = document.getElementById('btnLoader');

        // Display elements
        this.loading = document.getElementById('loading');
        this.errorMessage = document.getElementById('errorMessage');
        this.successMessage = document.getElementById('successMessage');
        this.resultsSection = document.getElementById('resultsSection');
        this.errorText = document.getElementById('errorText');

        // Metric elements
        this.viewCount = document.getElementById('viewCount');
        this.likeCount = document.getElementById('likeCount');
        this.commentCount = document.getElementById('commentCount');
        this.shareCount = document.getElementById('shareCount');

        // Detail elements
        this.postDate = document.getElementById('postDate');
        this.authorName = document.getElementById('authorName');
        this.postType = document.getElementById('postType');
        this.analysisTime = document.getElementById('analysisTime');
        this.originalLink = document.getElementById('originalLink');
        this.engagementRate = document.getElementById('engagementRate');
    }

    bindEvents() {
        this.analyzeBtn.addEventListener('click', () => this.analyzePost());
        this.postUrlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.analyzePost();
            }
        });
        this.postUrlInput.addEventListener('input', () => this.validateUrl());
    }

    setupValidation() {
        // Real-time URL validation
        this.postUrlInput.addEventListener('input', () => {
            const url = this.postUrlInput.value.trim();
            if (url && !this.isValidFacebookUrl(url)) {
                this.postUrlInput.style.borderColor = '#f44336';
            } else {
                this.postUrlInput.style.borderColor = '#e0e0e0';
            }
        });
    }

    isValidFacebookUrl(url) {
        const facebookUrlPatterns = [
            /^https?:\/\/(www\.)?facebook\.com\/[^\/]+\/posts\/\d+/,
            /^https?:\/\/(www\.)?facebook\.com\/[^\/]+\/photos\/[^\/]+\/\d+/,
            /^https?:\/\/(www\.)?facebook\.com\/photo\.php\?fbid=\d+/,
            /^https?:\/\/(www\.)?facebook\.com\/[^\/]+\/videos\/\d+/,
            /^https?:\/\/(www\.)?facebook\.com\/watch\/\?v=\d+/,
            /^https?:\/\/(www\.)?facebook\.com\/story\.php\?story_fbid=\d+/
        ];
        
        return facebookUrlPatterns.some(pattern => pattern.test(url));
    }

    validateUrl() {
        const url = this.postUrlInput.value.trim();
        
        if (!url) {
            this.showError('Vui lòng nhập URL bài viết Facebook');
            return false;
        }

        if (!this.isValidFacebookUrl(url)) {
            this.showError('URL không hợp lệ. Vui lòng nhập link bài viết Facebook đúng định dạng');
            return false;
        }

        this.hideMessages();
        return true;
    }

    async analyzePost() {
        if (!this.validateUrl()) {
            return;
        }

        const url = this.postUrlInput.value.trim();
        
        try {
            this.showLoading();
            this.hideMessages();
            
            // Simulate API call delay
            await this.delay(2000 + Math.random() * 2000);
            
            // Generate realistic mock data
            const postData = this.generateMockData(url);
            
            this.displayResults(postData);
            this.showSuccess();
            
        } catch (error) {
            this.showError('Có lỗi xảy ra khi phân tích bài viết. Vui lòng thử lại sau.');
            console.error('Analysis error:', error);
        } finally {
            this.hideLoading();
        }
    }

    generateMockData(url) {
        // Extract basic info from URL
        const urlParts = url.split('/');
        const username = this.extractUsername(url);
        
        // Generate realistic engagement numbers
        const baseViews = Math.floor(Math.random() * 50000) + 1000;
        const likeRate = 0.02 + Math.random() * 0.08; // 2-10% like rate
        const commentRate = 0.005 + Math.random() * 0.015; // 0.5-2% comment rate
        const shareRate = 0.001 + Math.random() * 0.009; // 0.1-1% share rate
        
        const likes = Math.floor(baseViews * likeRate);
        const comments = Math.floor(baseViews * commentRate);
        const shares = Math.floor(baseViews * shareRate);
        
        // Generate random post date (within last 30 days)
        const daysAgo = Math.floor(Math.random() * 30);
        const postDate = new Date();
        postDate.setDate(postDate.getDate() - daysAgo);
        
        // Post types in Vietnamese
        const postTypes = [
            'Bài viết văn bản',
            'Hình ảnh',
            'Video',
            'Album ảnh',
            'Chia sẻ link',
            'Sự kiện',
            'Live stream'
        ];
        
        const engagementTotal = likes + comments + shares;
        const engagementRate = ((engagementTotal / baseViews) * 100).toFixed(2);
        
        return {
            views: baseViews,
            likes: likes,
            comments: comments,
            shares: shares,
            postDate: postDate,
            authorName: username || 'Facebook User',
            postType: postTypes[Math.floor(Math.random() * postTypes.length)],
            originalUrl: url,
            engagementRate: engagementRate + '%',
            analysisTime: new Date()
        };
    }

    extractUsername(url) {
        try {
            const urlObj = new URL(url);
            const pathParts = urlObj.pathname.split('/').filter(part => part);
            
            if (pathParts.length > 0) {
                // Return the first part of the path as username
                return pathParts[0].replace(/[^a-zA-Z0-9._-]/g, '');
            }
        } catch (e) {
            console.log('Could not extract username from URL');
        }
        
        return null;
    }

    displayResults(data) {
        // Animate numbers counting up
        this.animateNumber(this.viewCount, data.views);
        this.animateNumber(this.likeCount, data.likes);
        this.animateNumber(this.commentCount, data.comments);
        this.animateNumber(this.shareCount, data.shares);
        
        // Set detail information
        this.postDate.textContent = this.formatDate(data.postDate);
        this.authorName.textContent = data.authorName;
        this.postType.textContent = data.postType;
        this.analysisTime.textContent = this.formatDateTime(data.analysisTime);
        this.originalLink.href = data.originalUrl;
        this.engagementRate.textContent = data.engagementRate;
        
        // Show results with animation
        this.resultsSection.style.display = 'block';
        this.resultsSection.classList.add('fade-in');
        
        // Scroll to results
        setTimeout(() => {
            this.resultsSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }, 500);
    }

    animateNumber(element, targetValue) {
        const duration = 2000; // 2 seconds
        const startValue = 0;
        const startTime = performance.now();
        
        const updateNumber = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOutQuart);
            
            element.textContent = this.formatNumber(currentValue);
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = this.formatNumber(targetValue);
            }
        };
        
        requestAnimationFrame(updateNumber);
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toLocaleString('vi-VN');
    }

    formatDate(date) {
        return date.toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    formatDateTime(date) {
        return date.toLocaleString('vi-VN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    showLoading() {
        this.analyzeBtn.disabled = true;
        this.btnText.style.display = 'none';
        this.btnLoader.style.display = 'inline';
        this.loading.style.display = 'block';
        this.resultsSection.style.display = 'none';
    }

    hideLoading() {
        this.analyzeBtn.disabled = false;
        this.btnText.style.display = 'inline';
        this.btnLoader.style.display = 'none';
        this.loading.style.display = 'none';
    }

    showError(message) {
        this.errorText.textContent = message;
        this.errorMessage.style.display = 'block';
        this.successMessage.style.display = 'none';
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            this.hideMessages();
        }, 5000);
    }

    showSuccess() {
        this.successMessage.style.display = 'block';
        this.errorMessage.style.display = 'none';
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            this.hideMessages();
        }, 3000);
    }

    hideMessages() {
        this.errorMessage.style.display = 'none';
        this.successMessage.style.display = 'none';
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Advanced Features
class AdvancedAnalytics {
    static generateInsights(data) {
        const insights = [];
        
        // Engagement rate analysis
        const engagementRate = parseFloat(data.engagementRate);
        if (engagementRate > 5) {
            insights.push('🔥 Tỷ lệ tương tác cao - Bài viết rất thành công');
        } else if (engagementRate > 2) {
            insights.push('👍 Tỷ lệ tương tác tốt - Bài viết có hiệu quả');
        } else {
            insights.push('📈 Tỷ lệ tương tác thấp - Cần cải thiện nội dung');
        }
        
        // View analysis
        if (data.views > 10000) {
            insights.push('👁️ Lượt xem cao - Nội dung viral');
        }
        
        // Comment ratio analysis
        const commentRatio = (data.comments / data.likes) * 100;
        if (commentRatio > 20) {
            insights.push('💬 Tỷ lệ bình luận cao - Nội dung gây tranh luận');
        }
        
        return insights;
    }
    
    static compareWithBenchmarks(data) {
        // Industry benchmarks (mock data)
        const benchmarks = {
            averageEngagement: 3.2,
            averageViews: 5000,
            averageLikes: 150
        };
        
        const comparison = {
            engagement: data.engagementRate > benchmarks.averageEngagement ? 'above' : 'below',
            views: data.views > benchmarks.averageViews ? 'above' : 'below',
            likes: data.likes > benchmarks.averageLikes ? 'above' : 'below'
        };
        
        return comparison;
    }
}

// URL Helper Functions
class URLHelper {
    static extractPostId(url) {
        const patterns = [
            /\/posts\/(\d+)/,
            /\/photos\/[^\/]+\/(\d+)/,
            /fbid=(\d+)/,
            /\/videos\/(\d+)/,
            /v=(\d+)/,
            /story_fbid=(\d+)/
        ];
        
        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match) {
                return match[1];
            }
        }
        
        return null;
    }
    
    static normalizeUrl(url) {
        // Remove tracking parameters and normalize URL
        try {
            const urlObj = new URL(url);
            const cleanParams = ['fbclid', 'utm_source', 'utm_medium', 'utm_campaign'];
            
            cleanParams.forEach(param => {
                urlObj.searchParams.delete(param);
            });
            
            return urlObj.toString();
        } catch (e) {
            return url;
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const analyzer = new FacebookPostAnalyzer();
    
    // Add some sample URLs for testing
    const sampleUrls = [
        'https://www.facebook.com/example/posts/123456789',
        'https://www.facebook.com/testpage/photos/a.123456789.123456.123456789/987654321',
        'https://www.facebook.com/demo/videos/123456789'
    ];
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to analyze
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            analyzer.analyzePost();
        }
        
        // Escape to clear
        if (e.key === 'Escape') {
            analyzer.postUrlInput.value = '';
            analyzer.hideMessages();
            analyzer.resultsSection.style.display = 'none';
        }
    });
    
    // Add tooltips and help text
    const helpTexts = {
        'postUrl': 'Nhập URL bài viết Facebook công khai. Ví dụ: https://www.facebook.com/username/posts/123456789'
    };
    
    Object.keys(helpTexts).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.title = helpTexts[id];
        }
    });
    
    console.log('🚀 Facebook Post Analyzer initialized successfully!');
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FacebookPostAnalyzer, AdvancedAnalytics, URLHelper };
}