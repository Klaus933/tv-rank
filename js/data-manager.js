// 数据管理器 - 专门处理数据相关的逻辑

class DataManager {
    constructor() {
        this.currentPlatform = 'all';
        this.currentContentType = 'all';
        this.cache = new Map();
        this.externalData = null; // 外部数据源（用于API数据）
    }

    // 设置外部数据源（用于API数据）
    setExternalData(data) {
        this.externalData = data;
        this.clearCache(); // 清除缓存以使用新数据
    }

    // 获取数据源（优先使用外部数据，否则使用tvShows）
    getDataSource() {
        return this.externalData || (typeof tvShows !== 'undefined' ? tvShows : []);
    }

    // 辅助函数：获取平台显示名称（支持多平台）
    getPlatformDisplayName(platform) {
        if (Array.isArray(platform)) {
            return platform.map(p => this.getPlatformName(p)).join('、');
        }
        return this.getPlatformName(platform);
    }

    // 获取当前平台
    getCurrentPlatform() {
        return this.currentPlatform;
    }

    // 设置当前平台
    setCurrentPlatform(platform) {
        this.currentPlatform = platform;
        // 清除缓存
        this.clearCache();
    }

    // 获取当前内容类型
    getCurrentContentType() {
        return this.currentContentType;
    }

    // 设置当前内容类型
    setCurrentContentType(contentType) {
        this.currentContentType = contentType;
        // 清除缓存
        this.clearCache();
    }

    // 获取当前省份
    getCurrentProvince() {
        return 'all';
    }

    // 设置当前省份
    setCurrentProvince(province) {
        // 省份筛选已移除，此方法保留为兼容性
        this.clearCache();
    }

    // 清除缓存
    clearCache() {
        this.cache.clear();
    }

    // 获取缓存数据
    getCachedData(key) {
        return this.cache.get(key);
    }

    // 设置缓存数据
    setCachedData(key, data) {
        this.cache.set(key, data);
    }

    // 根据平台过滤剧集（支持多平台和内容类型）
    filterByPlatform(platform) {
        const cacheKey = `filtered_${platform}_${this.currentContentType}`;
        if (this.cache.has(cacheKey)) {
            return this.getCachedData(cacheKey);
        }

        const dataSource = this.getDataSource();
        let result;
        if (platform === 'all') {
            result = [...dataSource];
        } else {
            result = dataSource.filter(show => {
                // platform 现在是数组，需要检查是否包含指定平台
                return Array.isArray(show.platform) && show.platform.includes(platform);
            });
        }

        // 按内容类型筛选
        if (this.currentContentType !== 'all') {
            result = result.filter(show => {
                const showType = show.contentType || 'dian_shi_ju';
                return showType === this.currentContentType;
            });
        }

        this.setCachedData(cacheKey, result);
        return result;
    }

    // 获取排行榜数据
    getRankedShows(type) {
        const cacheKey = `ranked_${type}_${this.currentPlatform}`;
        if (this.cache.has(cacheKey)) {
            return this.getCachedData(cacheKey);
        }

        const shows = this.filterByPlatform(this.currentPlatform);
        let result;

        switch (type) {
            case 'hot':
                result = [...shows].sort((a, b) => b.ranking.hot - a.ranking.hot);
                break;
            case 'rising':
                result = [...shows].sort((a, b) => b.ranking.rising - a.ranking.rising);
                break;
            case 'classic':
                result = [...shows].sort((a, b) => b.ranking.classic - a.ranking.classic);
                break;
            default:
                result = [...shows];
        }

        this.setCachedData(cacheKey, result);
        return result;
    }

    // 获取高评分剧集
    getTopRatedShows(limit = 10) {
        const cacheKey = `toprated_${limit}_${this.currentPlatform}`;
        if (this.cache.has(cacheKey)) {
            return this.getCachedData(cacheKey);
        }

        const shows = this.filterByPlatform(this.currentPlatform);
        const result = [...shows]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit);

        this.setCachedData(cacheKey, result);
        return result;
    }

    // 搜索剧集
    searchShows(query) {
        const cacheKey = `search_${query}_${this.currentPlatform}`;
        if (this.cache.has(cacheKey)) {
            return this.getCachedData(cacheKey);
        }

        const shows = this.filterByPlatform(this.currentPlatform);
        const lowerQuery = query.toLowerCase();

        const result = shows.filter(show =>
            show.title.toLowerCase().includes(lowerQuery) ||
            show.genre.toLowerCase().includes(lowerQuery) ||
            show.director.toLowerCase().includes(lowerQuery) ||
            show.actors.some(actor => actor.toLowerCase().includes(lowerQuery))
        );

        this.setCachedData(cacheKey, result);
        return result;
    }

    // 获取统计数据
    getStatistics() {
        const cacheKey = `stats_${this.currentPlatform}`;
        if (this.cache.has(cacheKey)) {
            return this.getCachedData(cacheKey);
        }

        const shows = this.filterByPlatform(this.currentPlatform);

        const result = {
            totalShows: shows.length,
            avgRating: (shows.reduce((sum, show) => sum + show.rating, 0) / shows.length).toFixed(1),
            platform: this.currentPlatform,
            province: 'all',
            topGenre: this.getTopGenre(shows),
            risingShows: shows.filter(show => show.ratingChange > 0).length,
            fallingShows: shows.filter(show => show.ratingChange < 0).length
        };

        this.setCachedData(cacheKey, result);
        return result;
    }

    // 获取最受欢迎的类型
    getTopGenre(shows) {
        const genreCount = {};
        shows.forEach(show => {
            genreCount[show.genre] = (genreCount[show.genre] || 0) + 1;
        });

        return Object.entries(genreCount)
            .sort((a, b) => b[1] - a[1])[0]?.[0] || '未知';
    }

    // 获取平台名称
    getPlatformName(platformCode) {
        const platformNames = {
            'all': '全部平台',
            'iqiyi': '爱奇艺',
            'youku': '优酷',
            'tencent': '腾讯视频',
            'mango': '芒果TV'
        };
        return platformNames[platformCode] || platformCode;
    }

    // 获取省份名称（已废弃，保留兼容性）
    getProvinceName(provinceCode) {
        return '全部地区';
    }

    // 获取所有省份（已废弃，保留兼容性）
    getAllProvinces() {
        return [{ code: 'all', name: '全部地区' }];
    }

    // 模拟数据更新
    simulateDataUpdate() {
        // 随机选择2-5个剧集进行更新
        const updateCount = Math.floor(Math.random() * 4) + 2;

        for (let i = 0; i < updateCount; i++) {
            const randomIndex = Math.floor(Math.random() * tvShows.length);
            const show = tvShows[randomIndex];

            // 随机更新评分
            const randomChange = (Math.random() - 0.5) * 0.2;
            const newRating = Math.max(7.0, Math.min(9.9, show.rating + randomChange));
            show.rating = Math.round(newRating * 10) / 10;
            show.ratingValue = Math.round(newRating * 1000);

            // 随机更新变化值
            show.ratingChange = (Math.random() - 0.5) * 5;

            // 随机更新排名
            if (Math.random() > 0.5) {
                const rankingType = ['hot', 'rising', 'classic'][Math.floor(Math.random() * 3)];
                const direction = Math.random() > 0.5 ? -1 : 1;
                show.ranking[rankingType] = Math.max(1, show.ranking[rankingType] + direction);
            }
        }

        // 更新后清除缓存
        this.clearCache();
    }

    // 导出数据为JSON
    exportToJSON() {
        const shows = this.filterByPlatform(this.currentPlatform);

        return {
            exportTime: new Date().toLocaleString('zh-CN'),
            platform: this.getPlatformName(this.currentPlatform),
            province: this.getProvinceName(this.currentProvince),
            statistics: this.getStatistics(),
            shows: shows
        };
    }

    // 导出数据为CSV（支持多平台和内容类型）
    exportToCSV() {
        const shows = this.filterByPlatform(this.currentPlatform);
        const contentTypeName = this.currentContentType === 'all' ? '全部类型' : RANK_TYPE_NAME_MAP[this.currentContentType] || '未知';
        const headers = [
            'ID', '剧名', '平台', '内容类型', '评分', '评分值', '评分变化', '集数',
            '类型', '导演', '上映日期', '主演', '热播排名', '上升排名', '经典排名', '简介'
        ];

        const rows = shows.map(show => [
            show.id,
            `"${show.title}"`,
            `"${this.getPlatformDisplayName(show.platform)}"`,
            `"${RANK_TYPE_NAME_MAP[show.contentType || 'dian_shi_ju'] || '电视剧'}"`,
            show.rating,
            show.ratingValue,
            show.ratingChange,
            show.episodes,
            `"${show.genre}"`,
            `"${show.director}"`,
            show.releaseDate,
            `"${show.actors.join('、')}"`,
            show.ranking.hot,
            show.ranking.rising,
            show.ranking.classic,
            `"${show.description}"`
        ]);

        let csv = `收视数据导出\n`;
        csv += `导出时间：${new Date().toLocaleString('zh-CN')}\n`;
        csv += `平台：${this.getPlatformName(this.currentPlatform)}\n`;
        csv += `类型：${contentTypeName}\n`;
        csv += `地区：${this.getProvinceName(this.currentProvince)}\n`;
        csv += `总数：${shows.length}\n\n`;
        csv += headers.join(',') + '\n';
        csv += rows.map(row => row.join(',')).join('\n');

        return '\ufeff' + csv; // BOM for UTF-8
    }
}

// 创建全局数据管理器实例
const dataManager = new DataManager();