// 图表管理器 - 专门处理图表相关的逻辑

class ChartManager {
    constructor() {
        this.charts = {};
        this.top10TrendPlatform = 'all'; // TOP10趋势图的筛选平台
        this.chartConfigs = {
            trends: {
                type: 'line',
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                usePointStyle: true,
                                padding: 15
                            }
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            callbacks: {
                                label: function(context) {
                                    let label = context.dataset.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    label += new Intl.NumberFormat('zh-CN').format(context.parsed.y) + '万次';
                                    return label;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            display: true,
                            title: {
                                display: true,
                                text: '时间'
                            },
                            grid: {
                                display: false
                            }
                        },
                        y: {
                            display: true,
                            title: {
                                display: true,
                                text: '播放量（万次）'
                            },
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + 'w';
                                }
                            }
                        }
                    },
                    interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false
                    }
                }
            },
            ratings: {
                type: 'bar',
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return '评分: ' + context.parsed.y;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            display: true,
                            grid: {
                                display: false
                            }
                        },
                        y: {
                            display: true,
                            beginAtZero: true,
                            max: 10,
                            ticks: {
                                stepSize: 1
                            }
                        }
                    }
                }
            },
            showTrend: {
                type: 'line',
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return '播放量: ' + new Intl.NumberFormat('zh-CN').format(context.parsed.y) + '万次';
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            display: true,
                            title: {
                                display: true,
                                text: '时间'
                            },
                            grid: {
                                display: false
                            }
                        },
                        y: {
                            display: true,
                            title: {
                                display: true,
                                text: '播放量（万次）'
                            },
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + 'w';
                                }
                            }
                        }
                    }
                }
            },
            top10Trend: {
                type: 'line',
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                usePointStyle: true,
                                padding: 15,
                                boxWidth: 12,
                                font: {
                                    size: 11
                                }
                            }
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            callbacks: {
                                label: function(context) {
                                    let label = context.dataset.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    label += new Intl.NumberFormat('zh-CN').format(context.parsed.y) + '万次';
                                    return label;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            display: true,
                            title: {
                                display: true,
                                text: '时间'
                            },
                            grid: {
                                display: false
                            }
                        },
                        y: {
                            display: true,
                            title: {
                                display: true,
                                text: '播放量（万次）'
                            },
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + 'w';
                                }
                            }
                        }
                    },
                    interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false
                    }
                }
            }
        };
    }

    // 初始化趋势图
    initTrendsChart(canvasId) {
        const ctx = document.getElementById(canvasId).getContext('2d');

        // 生成模拟数据
        const dates = this.getLast7Days();
        const platforms = this.getVisiblePlatforms();
        const datasets = platforms.map((platform, index) => ({
            label: platform.name,
            data: this.generateTrendData(dates.length, 50 + index * 20),
            borderColor: this.getPlatformColor(platform.code),
            backgroundColor: this.getPlatformColor(platform.code, 0.1),
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 6
        }));

        this.charts.trends = new Chart(ctx, {
            type: this.chartConfigs.trends.type,
            data: {
                labels: dates,
                datasets: datasets
            },
            options: this.chartConfigs.trends.options
        });

        return this.charts.trends;
    }

    // 初始化评分对比图
    initRatingsChart(canvasId, topShows = 8) {
        const ctx = document.getElementById(canvasId).getContext('2d');

        // 使用数据管理器获取当前平台的高评分剧集
        const shows = dataManager.getTopRatedShows(topShows);

        const labels = shows.map(show => show.title);
        const data = shows.map(show => show.rating);
        const backgroundColor = shows.map(show => this.getRatingColor(show.rating));

        this.charts.ratings = new Chart(ctx, {
            type: this.chartConfigs.ratings.type,
            data: {
                labels: labels,
                datasets: [{
                    label: '评分',
                    data: data,
                    backgroundColor: backgroundColor,
                    borderColor: backgroundColor.map(color => color.replace('0.8', '1')),
                    borderWidth: 2
                }]
            },
            options: this.chartConfigs.ratings.options
        });

        return this.charts.ratings;
    }

    // 初始化电视剧收视趋势图
    initShowTrendChart(canvasId, showId) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        const show = tvShows.find(s => s.id === showId);

        if (!show) return null;

        // 生成该剧的收视趋势数据
        const dates = this.getLast30Days();
        const data = this.generateShowTrendData(show);

        // 销毁旧图表
        if (this.charts.showTrend) {
            this.charts.showTrend.destroy();
        }

        // 获取平台颜色
        const platformColor = this.getPlatformColor(show.platform);

        this.charts.showTrend = new Chart(ctx, {
            type: this.chartConfigs.showTrend.type,
            data: {
                labels: dates,
                datasets: [{
                    label: show.title,
                    data: data,
                    borderColor: platformColor,
                    backgroundColor: platformColor.replace('1)', '0.1)'),
                    tension: 0.4,
                    fill: true,
                    pointRadius: 3,
                    pointHoverRadius: 5
                }]
            },
            options: {
                ...this.chartConfigs.showTrend.options,
                plugins: {
                    ...this.chartConfigs.showTrend.options.plugins,
                    title: {
                        display: true,
                        text: `${show.title} - 近30天收视趋势`,
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    }
                }
            }
        });

        return this.charts.showTrend;
    }

    // 初始化TOP10趋势图
    initTop10TrendChart(canvasId, platform = 'all') {
        const ctx = document.getElementById(canvasId).getContext('2d');

        // 保存当前平台
        this.top10TrendPlatform = platform;

        // 获取热播榜TOP10（根据筛选平台）
        const top10Shows = this.getTop10ShowsByPlatform(platform);
        const dates = this.getLast7Days();

        // 生成每个电视剧的趋势数据
        const datasets = top10Shows.map((show, index) => ({
            label: show.title,
            data: this.generateShowTrendData(show).slice(0, 7), // 取最近7天数据
            borderColor: this.getTop10Color(index),
            backgroundColor: this.getTop10Color(index, 0.1),
            tension: 0.4,
            pointRadius: 2,
            pointHoverRadius: 4
        }));

        // 销毁旧图表
        if (this.charts.top10Trend) {
            this.charts.top10Trend.destroy();
        }

        this.charts.top10Trend = new Chart(ctx, {
            type: this.chartConfigs.top10Trend.type,
            data: {
                labels: dates,
                datasets: datasets
            },
            options: this.chartConfigs.top10Trend.options
        });

        return this.charts.top10Trend;
    }

    // 获取TOP10颜色（使用不同的颜色区分前10名）
    getTop10Color(index, alpha = 1) {
        const colors = [
            `rgba(255, 99, 132, ${alpha})`,   // 第1名 - 红色
            `rgba(54, 162, 235, ${alpha})`,    // 第2名 - 蓝色
            `rgba(255, 206, 86, ${alpha})`,    // 第3名 - 黄色
            `rgba(75, 192, 192, ${alpha})`,    // 第4名 - 青色
            `rgba(153, 102, 255, ${alpha})`,   // 第5名 - 紫色
            `rgba(255, 159, 64, ${alpha})`,    // 第6名 - 橙色
            `rgba(199, 199, 199, ${alpha})`,   // 第7名 - 灰色
            `rgba(83, 102, 255, ${alpha})`,    // 第8名 - 靛蓝
            `rgba(255, 99, 255, ${alpha})`,    // 第9名 - 粉色
            `rgba(99, 255, 132, ${alpha})`     // 第10名 - 绿色
        ];
        return colors[index % colors.length];
    }

    // 根据平台获取TOP10热播电视剧
    getTop10ShowsByPlatform(platform) {
        let shows;

        if (platform === 'all') {
            // 全平台：从所有电视剧中获取TOP10
            shows = dataManager.getRankedShows('hot').slice(0, 10);
        } else {
            // 指定平台：只显示该平台的TOP10
            const platformShows = dataManager.filterByPlatform(platform);
            shows = [...platformShows]
                .sort((a, b) => b.ranking.hot - a.ranking.hot)
                .slice(0, 10);
        }

        return shows;
    }

    // 获取当前TOP10趋势图的平台
    getTop10TrendPlatform() {
        return this.top10TrendPlatform;
    }

    // 更新TOP10趋势图
    updateTop10TrendChart(platform) {
        if (!this.charts.top10Trend) return;

        // 如果传入平台参数，更新当前平台
        if (platform) {
            this.top10TrendPlatform = platform;
        }

        const top10Shows = this.getTop10ShowsByPlatform(this.top10TrendPlatform);
        const dates = this.getLast7Days();

        this.charts.top10Trend.data.labels = dates;
        this.charts.top10Trend.data.datasets = top10Shows.map((show, index) => ({
            label: show.title,
            data: this.generateShowTrendData(show).slice(0, 7),
            borderColor: this.getTop10Color(index),
            backgroundColor: this.getTop10Color(index, 0.1),
            tension: 0.4,
            pointRadius: 2,
            pointHoverRadius: 4
        }));

        this.charts.top10Trend.update('active');
    }

    // 更新趋势图
    updateTrendsChart() {
        if (!this.charts.trends) return;

        const newDates = this.getLast7Days();
        const datasets = this.charts.trends.data.datasets;

        // 更新日期
        this.charts.trends.data.labels = newDates;

        // 获取当前可见的平台
        const visiblePlatforms = this.getVisiblePlatforms();

        // 更新数据集
        this.charts.trends.data.datasets = visiblePlatforms.map((platform, index) => ({
            label: platform.name,
            data: this.generateTrendData(newDates.length, 50 + index * 20),
            borderColor: this.getPlatformColor(platform.code),
            backgroundColor: this.getPlatformColor(platform.code, 0.1),
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 6
        }));

        this.charts.trends.update('active');
    }

    // 更新评分图
    updateRatingsChart() {
        if (!this.charts.ratings) return;

        const topShows = this.charts.ratings.data.labels.length;
        const shows = dataManager.getTopRatedShows(topShows);

        // 更新数据
        this.charts.ratings.data.labels = shows.map(show => show.title);
        this.charts.ratings.data.datasets[0].data = shows.map(show => show.rating);
        this.charts.ratings.data.datasets[0].backgroundColor = shows.map(show => this.getRatingColor(show.rating));
        this.charts.ratings.data.datasets[0].borderColor = shows.map(show => this.getRatingColor(show.rating).replace('0.8', '1'));

        this.charts.ratings.update('active');
    }

    // 更新电视剧趋势图
    updateShowTrendChart(showId) {
        if (!this.charts.showTrend) return;

        const show = tvShows.find(s => s.id === showId);
        if (!show) return;

        const dates = this.getLast30Days();
        const data = this.generateShowTrendData(show);

        this.charts.showTrend.data.labels = dates;
        this.charts.showTrend.data.datasets[0].label = show.title;
        this.charts.showTrend.data.datasets[0].data = data;
        this.charts.showTrend.data.datasets[0].borderColor = this.getPlatformColor(show.platform);
        this.charts.showTrend.data.datasets[0].backgroundColor = this.getPlatformColor(show.platform, 0.1);
        this.charts.showTrend.options.plugins.title.text = `${show.title} - 近30天收视趋势`;

        this.charts.showTrend.update('active');
    }

    // 获取最近7天的日期
    getLast7Days() {
        const dates = [];
        const now = new Date();
        for (let i = 6; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            dates.push(date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }));
        }
        return dates;
    }

    // 获取最近30天的日期
    getLast30Days() {
        const dates = [];
        const now = new Date();
        for (let i = 29; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            dates.push(date.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }));
        }
        return dates;
    }

    // 生成趋势数据
    generateTrendData(length, baseValue) {
        const data = [];
        let value = baseValue * (0.8 + Math.random() * 0.4);

        for (let i = 0; i < length; i++) {
            value += (Math.random() - 0.5) * 10;
            value = Math.max(10, Math.min(200, value));
            data.push(Math.round(value));
        }

        return data;
    }

    // 生成电视剧收视趋势数据
    generateShowTrendData(show) {
        const data = [];
        let baseValue = show.rating * 10;

        // 根据评分生成基础值
        if (show.rating >= 9) baseValue = 150 + Math.random() * 50;
        else if (show.rating >= 8) baseValue = 100 + Math.random() * 50;
        else if (show.rating >= 7) baseValue = 50 + Math.random() * 50;
        else baseValue = 20 + Math.random() * 30;

        for (let i = 0; i < 30; i++) {
            // 添加随机波动和趋势
            const trend = (Math.random() - 0.5) * 20;
            const noise = (Math.random() - 0.5) * 10;
            baseValue = baseValue + trend + noise;
            baseValue = Math.max(10, Math.min(300, baseValue));
            data.push(Math.round(baseValue));
        }

        return data;
    }

    // 获取可见的平台
    getVisiblePlatforms() {
        const currentPlatform = dataManager.getCurrentPlatform();

        if (currentPlatform === 'all') {
            return [
                { code: 'iqiyi', name: '爱奇艺' },
                { code: 'youku', name: '优酷' },
                { code: 'tencent', name: '腾讯视频' },
                { code: 'mango', name: '芒果TV' }
            ];
        } else {
            const platformName = this.getPlatformName(currentPlatform);
            return [{ code: currentPlatform, name: platformName }];
        }
    }

    // 获取平台颜色
    getPlatformColor(platform, alpha = 1) {
        const colors = {
            'iqiyi': `rgba(255, 99, 132, ${alpha})`,
            'youku': `rgba(54, 162, 235, ${alpha})`,
            'tencent': `rgba(255, 206, 86, ${alpha})`,
            'mango': `rgba(75, 192, 192, ${alpha})`
        };
        return colors[platform] || `rgba(153, 102, 255, ${alpha})`;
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

    // 获取评分颜色
    getRatingColor(rating) {
        if (rating >= 9) return 'rgba(75, 192, 192, 0.8)'; // 青色 - 优秀
        if (rating >= 8) return 'rgba(54, 162, 235, 0.8)';  // 蓝色 - 良好
        if (rating >= 7) return 'rgba(255, 206, 86, 0.8)';  // 黄色 - 一般
        if (rating >= 6) return 'rgba(255, 159, 64, 0.8)';  // 橙色 - 及格
        return 'rgba(255, 99, 132, 0.8)';                   // 红色 - 较差
    }

    // 添加图表动画效果
    addChartAnimations() {
        if (!this.charts.trends) return;

        // 为趋势图添加粒子效果
        const chartContainer = document.getElementById('trendsChart').parentElement;
        chartContainer.addEventListener('mouseenter', () => {
            this.charts.trends.options.animation.duration = 1000;
        });

        chartContainer.addEventListener('mouseleave', () => {
            this.charts.trends.options.animation.duration = 750;
        });
    }

    // 销毁图表
    destroyChart(chartName) {
        if (this.charts[chartName]) {
            this.charts[chartName].destroy();
            delete this.charts[chartName];
        }
    }

    // 销毁所有图表
    destroyAllCharts() {
        Object.keys(this.charts).forEach(chartName => {
            this.destroyChart(chartName);
        });
    }
}