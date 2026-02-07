// 全局变量
let currentPlatform = 'iqiyi'; // 默认爱奇艺
let currentRankType = 'hot';
let currentRankTypeCode = 'all'; // 榜单类型代码
let currentRankTypes = []; // 当前可用的榜单类型
let currentRankData = []; // 当前榜单数据
let lineChart = null;
let barChart = null;
let realtimeUpdateInterval = null;
let ratingUpdateInterval = null;
let chartManager = null;

// 榜单数据缓存
let currentData = [];

// 辅助函数：获取平台显示名称（支持多平台）
function getPlatformDisplayName(platform) {
    if (Array.isArray(platform)) {
        return platform.map(p => getPlatformName(p)).join('、');
    }
    return getPlatformName(platform);
}

// 获取平台名称
function getPlatformName(platformCode) {
    if (typeof getPlatformNameFromAPI === 'function') {
        return getPlatformNameFromAPI(platformCode);
    }
    const names = {
        'all': '全部平台',
        'iqiyi': '爱奇艺',
        'youku': '优酷',
        'tencent': '腾讯视频',
        'mango': '芒果TV'
    };
    return names[platformCode] || platformCode;
}

// 获取内容类型名称
function getContentTypeName(contentType) {
    const names = {
        'all': '全部',
        'dian_shi_ju': '电视剧',
        'zong_yi': '综艺',
        'dian_ying': '电影',
        'dong_man': '动漫',
        'ji_lu_pian': '纪录片',
        'child': '少儿'
    };
    return names[contentType] || '未知';
}

// 从API获取平台名称
function getPlatformNameFromAPI(platformCode) {
    const apiNames = {
        'IQIYI': '爱奇艺',
        'YOUKU': '优酷',
        'TENCENT': '腾讯视频',
        'MANGO': '芒果TV'
    };
    return apiNames[platformCode] || platformCode;
}

// 初始化页面
document.addEventListener('DOMContentLoaded', async function() {
    initializeChartManager();
    initializeEventListeners();
    startRealTimeUpdates();

    // 先加载静态数据，确保页面有内容显示
    currentData = [...tvShows];
    // 更新dataManager的数据源
    if (typeof dataManager !== 'undefined' && dataManager.setExternalData) {
        dataManager.setExternalData(currentData);
    }

    // 默认选择爱奇艺并加载榜单类型
    await loadRankTypesForPlatform('iqiyi');

    // 页面卸载时清理定时器
    window.addEventListener('beforeunload', function() {
        stopRealTimeUpdates();
    });
});

// 初始化图表管理器
function initializeChartManager() {
    chartManager = new ChartManager();
}

// 初始化事件监听器
function initializeEventListeners() {
    // 平台标签切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', async function() {
            const platform = this.dataset.platform;
            if (platform) {
                await switchPlatform(platform);
            }
        });
    });

    // 榜单类型标签切换（包含"全部"和动态生成的类型）
    document.addEventListener('click', function(e) {
        const typeTab = e.target.closest('.type-tab');
        if (!typeTab) return;

        const type = typeTab.dataset.type;
        if (type === 'all') {
            switchRankType('all');
        } else {
            // 动态生成的榜单类型，调用loadRankData
            loadRankForType(type);
        }
    });

    // 排行榜标签切换
    document.querySelectorAll('.ranking-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const type = this.dataset.type;
            switchRankingSortType(type);
        });
    });

    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // 导出功能
    const exportBtn = document.getElementById('exportBtn');
    exportBtn.addEventListener('click', exportData);

    // 电视剧趋势选择
    const showSelect = document.getElementById('showSelect');
    const showTrendBtn = document.getElementById('showTrendBtn');

    showTrendBtn.addEventListener('click', showShowTrend);
    showSelect.addEventListener('change', function() {
        if (this.value) {
            showShowTrend();
        }
    });

    // 模态框关闭
    const modal = document.getElementById('detailModal');
    const actorModal = document.getElementById('actorDetailModal');
    const closeBtn = document.querySelector('.close');
    const actorCloseBtn = document.querySelector('.actor-modal-close');

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    actorCloseBtn.addEventListener('click', () => {
        actorModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
        if (e.target === actorModal) {
            actorModal.style.display = 'none';
        }
    });
}

// 切换平台
async function switchPlatform(platform) {
    currentPlatform = platform;

    // 更新标签状态
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.platform === platform) {
            btn.classList.add('active');
        }
    });

    // 更新dataManager的平台
    if (typeof dataManager !== 'undefined' && dataManager.setCurrentPlatform) {
        dataManager.setCurrentPlatform(platform);
    }

    // 加载该平台的榜单类型
    if (platform !== 'all') {
        await loadRankTypesForPlatform(platform);
    } else {
        // 全部平台，显示所有类型选项
        showAllRankTypes();
    }

    // 重置榜单类型选择
    currentRankTypeCode = 'all';
    updateRankTypeButtons();

    // 更新内容
    updateRankingList();
    updateDetailsGrid();
    updateCharts();
    initializeShowSelector();

    // 隐藏电视剧趋势图
    document.getElementById('showTrendChartContainer').style.display = 'none';
    document.getElementById('showSelect').value = '';

    // 显示提示
    const platformName = getPlatformName(platform);
    showToast(`已切换至${platformName}`);
}

// 加载平台的榜单类型
async function loadRankTypesForPlatform(platform) {
    const rankTypeContainer = document.getElementById('rankTypeContainer');
    rankTypeContainer.innerHTML = '<div class="loading-type"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>';

    try {
        const platformCode = PLATFORM_CODE_MAP[platform];
        const rankTypes = await getRankTypesBySource(platformCode);

        if (rankTypes && rankTypes.length > 0) {
            currentRankTypes = rankTypes;
            renderRankTypes(rankTypes);

            // 自动选择第一个榜单类型并加载榜单数据
            const firstType = rankTypes[0];
            await loadRankData(firstType);

            // 图表初始化会在loadRankData完成后自动触发
        } else {
            rankTypeContainer.innerHTML = '<div class="loading-type">暂无榜单类型</div>';
        }
    } catch (error) {
        console.error('加载榜单类型失败:', error);

        // 检测到CORS错误，使用静态数据和榜单类型
        if (error.message && error.message.includes('CORS')) {
            console.warn('使用静态数据和榜单类型作为后备');
            rankTypeContainer.innerHTML = '<div class="loading-type">使用静态数据（API连接失败）</div>';

            // 使用静态的榜单类型（格式与API返回一致）
            currentRankTypes = [
                { type: 'IQIYI_RANK_DIAN_SHI_JU', typeName: '电视剧' },
                { type: 'IQIYI_RANK_ZONG_YI', typeName: '综艺' },
                { type: 'IQIYI_RANK_DIAN_YING', typeName: '电影' },
                { type: 'IQIYI_RANK_DONG_MAN', typeName: '动漫' },
                { type: 'IQIYI_RANK_JI_LU_PIAN', typeName: '纪录片' },
                { type: 'IQIYI_RANK_CHILD', typeName: '少儿' }
            ];
            renderRankTypes(currentRankTypes);

            // 使用静态数据
            currentData = [...tvShows];
            // 更新dataManager的数据源
            if (typeof dataManager !== 'undefined' && dataManager.setExternalData) {
                dataManager.setExternalData(currentData);
            }
            updateRankingList();
            updateDetailsGrid();
            initializeShowSelector();
            initializeCharts();

            showToast('API连接失败，已切换到静态数据', 'info');
        } else {
            rankTypeContainer.innerHTML = '<div class="loading-type">加载失败，请重试</div>';
            showToast('加载榜单类型失败', 'error');
        }
    }
}

// 显示所有榜单类型（全部平台模式）
function showAllRankTypes() {
    const rankTypeContainer = document.getElementById('rankTypeContainer');

    // 使用与API一致的格式，但显示简化的名称
    currentRankTypes = [
        { type: 'IQIYI_RANK_DIAN_SHI_JU', typeName: '电视剧' },
        { type: 'IQIYI_RANK_ZONG_YI', typeName: '综艺' },
        { type: 'IQIYI_RANK_DIAN_YING', typeName: '电影' },
        { type: 'IQIYI_RANK_DONG_MAN', typeName: '动漫' },
        { type: 'IQIYI_RANK_JI_LU_PIAN', typeName: '纪录片' },
        { type: 'IQIYI_RANK_CHILD', typeName: '少儿' }
    ];

    renderRankTypes(currentRankTypes);
}

// 渲染榜单类型按钮
function renderRankTypes(rankTypes) {
    const rankTypeContainer = document.getElementById('rankTypeContainer');
    rankTypeContainer.innerHTML = rankTypes.map(type => `
        <button class="type-tab ${currentRankTypeCode === type.type ? 'active' : ''}" data-type="${type.type}">
            ${simplifyTypeName(type.typeName || type.type)}
        </button>
    `).join('');
}

// 简化榜单类型名称（去除"平台榜单_"前缀）
function simplifyTypeName(typeName) {
    if (!typeName) return '未知';

    // 如果名称中包含"榜单"，提取后面的部分
    const match = typeName.match(/榜单_(.+)$/);
    if (match) {
        return match[1]; // 返回"_"后面的内容
    }

    return typeName;
}

// 加载指定类型的榜单数据
async function loadRankForType(typeCode) {
    const rankType = currentRankTypes.find(t => t.type === typeCode);
    if (!rankType) {
        console.warn('榜单类型未找到:', typeCode);
        return;
    }

    await loadRankData(rankType);
}

// 切换榜单类型（用于"全部"按钮）
async function switchRankType(typeCode) {
    currentRankTypeCode = typeCode;
    updateRankTypeButtons();

    // 如果是全部，使用静态数据
    if (typeCode === 'all') {
        currentData = [...tvShows];
        // 更新dataManager的数据源
        if (typeof dataManager !== 'undefined' && dataManager.setExternalData) {
            dataManager.setExternalData(currentData);
        }
        updateRankingList();
        updateDetailsGrid();
        initializeShowSelector();
        return;
    }

    // 获取对应的榜单类型
    const rankType = currentRankTypes.find(t => t.type === typeCode);
    if (!rankType) {
        console.warn('榜单类型未找到:', typeCode);
        return;
    }

    // 调用API获取榜单数据
    await loadRankData(rankType);
}

// 切换排行榜排序类型（hot/rising/classic）
function switchRankingSortType(type) {
    currentRankType = type;

    // 更新标签状态
    document.querySelectorAll('.ranking-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.type === type) {
            tab.classList.add('active');
        }
    });

    // 更新排行榜
    updateRankingList();
}

// 更新榜单类型按钮状态
function updateRankTypeButtons() {
    document.querySelectorAll('.type-tab').forEach(tab => {
        tab.classList.remove('active');
        const type = tab.dataset.type;
        if (type === currentRankTypeCode) {
            tab.classList.add('active');
        }
    });
}

// 加载榜单数据
async function loadRankData(rankType) {
    const rankingList = document.getElementById('rankingList');
    const detailsGrid = document.getElementById('detailsGrid');

    rankingList.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>';
    detailsGrid.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>';

    try {
        const platformCode = PLATFORM_CODE_MAP[currentPlatform];
        const typeCode = rankType.type;
        const yesterday = getYesterdayDate();
        const today = getTodayDate();

        // 调用API获取榜单数据
        const result = await searchRankList(platformCode, typeCode, yesterday, today);

        if (result && result.records && result.records.length > 0) {
            currentData = result.records.map(record => transformAPIDataToShow(record));
            // 更新dataManager的数据源
            if (typeof dataManager !== 'undefined' && dataManager.setExternalData) {
                dataManager.setExternalData(currentData);
            }
            updateRankingList();
            updateDetailsGrid();
            initializeShowSelector();
            // 更新图表
            updateCharts();

            // 显示提示
            let typeName = rankType.typeName;
            const platformName = getPlatformNameFromAPI(platformCode);
            showToast(`已加载${platformName}${typeName}榜单`);
        } else {
            // API返回无数据，使用静态数据
            let typeName = RANK_TYPE_NAME_MAP[typeCode] || '未知';
            showToast(`暂无${typeName}榜单数据`);

            // 如果是全部类型，显示所有静态数据
            if (currentRankTypeCode === 'all') {
                currentData = [...tvShows];
                // 更新dataManager的数据源
                if (typeof dataManager !== 'undefined' && dataManager.setExternalData) {
                    dataManager.setExternalData(currentData);
                }
            }
            updateRankingList();
            updateDetailsGrid();
            updateCharts();
        }
    } catch (error) {
        console.error('加载榜单数据失败:', error);

        // 检测到CORS错误，使用静态数据
        if (error.message && error.message.includes('CORS')) {
            console.warn('CORS错误，使用静态数据');
            showToast('API连接失败，已切换到静态数据', 'info');
            currentData = [...tvShows];
            // 更新dataManager的数据源
            if (typeof dataManager !== 'undefined' && dataManager.setExternalData) {
                dataManager.setExternalData(currentData);
            }
            updateRankingList();
            updateDetailsGrid();
            initializeShowSelector();
            updateCharts();
        } else {
            showToast('加载榜单数据失败，请重试', 'error');

            // 出错时使用静态数据
            if (currentRankTypeCode === 'all') {
                currentData = [...tvShows];
                // 更新dataManager的数据源
                if (typeof dataManager !== 'undefined' && dataManager.setExternalData) {
                    dataManager.setExternalData(currentData);
                }
            }
            updateRankingList();
            updateDetailsGrid();
            updateCharts();
        }
    }
}

// 将API数据转换为剧集数据格式
function transformAPIDataToShow(record) {
    return {
        id: record.basePsId || Date.now(),
        title: record.name || '未知',
        platform: [currentPlatform], // 从平台代码映射
        platformName: [getPlatformNameFromAPI(PLATFORM_CODE_MAP[currentPlatform])],
        rating: record.score || 0,
        ratingValue: Math.floor((record.score || 0) * 100),
        ratingChange: 0,
        viewership: 0,
        episodes: 0,
        genre: record.secondCategories ? record.secondCategories.join('、') : '',
        director: record.directors ? record.directors.join('、') : '',
        releaseDate: record.startDate || '',
        actors: record.leadingRoles || [],
        description: record.summary || '',
        poster: 'default',
        keywords: [],
        highlights: '',
        ranking: { hot: record.sort || 0, rising: record.sort || 0, classic: record.sort || 0 },
        trend: [],
        originalRecord: record // 保存原始数据
    };
}

// 切换排行榜类型
function switchRankType(type) {
    currentRankType = type;

    // 更新标签状态
    document.querySelectorAll('.ranking-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.type === type) {
            tab.classList.add('active');
        }
    });

    // 更新排行榜
    updateRankingList();
}

// 创建排行榜HTML（内部内容，不包含外层div）
function createRankingItemHTML(show, index) {
    const changeIcon = show.ratingChange > 0
        ? '<i class="fas fa-arrow-up"></i>'
        : show.ratingChange < 0
            ? '<i class="fas fa-arrow-down"></i>'
            : '<i class="fas fa-minus"></i>';

    const changeColor = show.ratingChange > 0 ? '#2ecc71' : show.ratingChange < 0 ? '#e74c3c' : '#95a5a6';

    // 提取年份
    const year = show.releaseDate ? show.releaseDate.split('-')[0] : '';

    // 生成主演列表
    const actorsHTML = show.actors && show.actors.length > 0
        ? show.actors.slice(0, 4).map(actor => `
            <span class="actor-tag">${actor}</span>
        `).join('') + (show.actors.length > 4 ? `<span class="actor-more">...</span>` : '')
        : '<span class="actor-tag">暂无主演信息</span>';

    // 添加特殊的前三名标识
    let rankIcon = '';
    if (index === 0) rankIcon = '<i class="fas fa-medal rank-gold"></i>';
    else if (index === 1) rankIcon = '<i class="fas fa-medal rank-silver"></i>';
    else if (index === 2) rankIcon = '<i class="fas fa-medal rank-bronze"></i>';

    return `
            <div class="rank-number">
                ${rankIcon}
                ${index + 1}
            </div>
            <div class="ranking-info">
                <div class="ranking-header">
                    <div class="ranking-poster">
                        <i class="fas fa-tv poster-fallback"></i>
                    </div>
                    <div class="ranking-main-info">
                        <div class="ranking-title-row">
                            <div class="ranking-title">${show.title}</div>
                            <div class="ranking-rating-info">
                                <span class="ranking-rating">
                                    <i class="fas fa-star"></i>
                                    ${show.rating > 0 ? show.rating : 'N/A'}
                                </span>
                                <span class="rating-change" style="color: ${changeColor}">
                                    ${changeIcon} ${Math.abs(show.ratingChange).toFixed(2)}%
                                </span>
                            </div>
                        </div>
                        <div class="ranking-meta">
                            <span class="ranking-platform">${getPlatformDisplayName(show.platform)}</span>
                            <span class="ranking-genre">${show.genre}</span>
                            <span class="ranking-year">${year}年</span>
                        </div>
                        <div class="ranking-extra-info">
                            <div class="actors-row">
                                主演：${actorsHTML}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    `;
}

// 更新排行榜列表
function updateRankingList() {
    const rankingList = document.getElementById('rankingList');

    // 显示加载状态
    rankingList.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>';

    // 使用 setTimeout 来模拟异步加载，提升用户体验
    setTimeout(() => {
        let shows = [...currentData];

        // 根据排行榜类型排序
        if (currentRankType === 'hot') {
            shows = shows.sort((a, b) => (b.ranking?.hot || 0) - (a.ranking?.hot || 0));
        } else if (currentRankType === 'rising') {
            shows = shows.sort((a, b) => (b.ranking?.rising || 0) - (a.ranking?.rising || 0));
        } else if (currentRankType === 'classic') {
            shows = shows.sort((a, b) => (b.ranking?.classic || 0) - (a.ranking?.classic || 0));
        }

        if (shows.length === 0) {
            rankingList.innerHTML = `
                <div style="text-align: center; padding: 40px;">
                    <i class="fas fa-tv" style="font-size: 3em; color: #ccc; margin-bottom: 10px;"></i>
                    <p>暂无数据</p>
                </div>
            `;
            return;
        }

        rankingList.innerHTML = shows.slice(0, 10).map((show, index) => {
            const itemHTML = createRankingItemHTML(show, index);
            return `<div class="ranking-item" onclick="showDetail(${show.id})">${itemHTML}</div>`;
        }).join('');
    }, 300);
}

// 创建详情卡片HTML
function createDetailCardHTML(show) {
    return `
        <div class="detail-card" onclick="showDetail(${show.id})">
            <div class="detail-poster">
                <i class="fas fa-tv fallback-icon"></i>
            </div>
            <div class="detail-info">
                <div class="detail-title">${show.title}</div>
                <div class="detail-meta">
                    <span class="detail-platform">${getPlatformDisplayName(show.platform)}</span>
                    <span class="detail-rating">
                        <i class="fas fa-star"></i>
                        ${show.rating > 0 ? show.rating : 'N/A'}
                    </span>
                </div>
                <div class="detail-episodes">${show.genre}</div>
            </div>
        </div>
    `;
}

// 更新详情网格
function updateDetailsGrid() {
    const detailsGrid = document.getElementById('detailsGrid');

    // 显示加载状态
    detailsGrid.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>';

    setTimeout(() => {
        let shows = [...currentData];

        if (shows.length === 0) {
            detailsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                    <i class="fas fa-tv" style="font-size: 3em; color: #ccc; margin-bottom: 10px;"></i>
                    <p>暂无数据</p>
                </div>
            `;
            return;
        }

        detailsGrid.innerHTML = shows.map(show => createDetailCardHTML(show)).join('');
    }, 300);
}

// 初始化图表
function initializeCharts() {
    // 使用图表管理器初始化图表
    chartManager.initTrendsChart('trendsChart');
    chartManager.initRatingsChart('ratingsChart');
    chartManager.initTop10TrendChart('top10TrendChart');
}

// 更新图表数据
function updateCharts() {
    if (chartManager) {
        chartManager.updateTrendsChart();
        chartManager.updateRatingsChart();
        chartManager.updateTop10TrendChart();
    }
}

// 显示详情模态框
function showDetail(showId) {
    const show = currentData.find(s => s.id === showId);
    if (!show) return;

    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');

    // 计算该剧集的各项排名
    const hotRank = currentData.findIndex(s => s.id === showId) + 1;
    const risingRank = currentData.findIndex(s => s.id === showId) + 1;
    const classicRank = currentData.findIndex(s => s.id === showId) + 1;

    modalBody.innerHTML = `
        <div class="modal-detail-grid">
            <div class="modal-poster">
                <i class="fas fa-tv fallback-icon" style="display: none;"></i>
            </div>
            <div class="modal-info">
                <h3>${show.title}</h3>
                <div class="modal-meta">
                    <div class="modal-meta-item">
                        <span class="modal-meta-label">平台：</span>
                        <span>${getPlatformDisplayName(show.platform)}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="modal-meta-label">类型：</span>
                        <span>${show.genre}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="modal-meta-label">评分：</span>
                        <span class="detail-rating">
                            <i class="fas fa-star"></i>
                            ${show.rating > 0 ? show.rating : 'N/A'}
                        </span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="modal-meta-label">导演：</span>
                        <span>${show.director}</span>
                    </div>
                    <div class="modal-meta-item">
                        <span class="modal-meta-label">上映日期：</span>
                        <span>${show.releaseDate}</span>
                    </div>
                </div>
                <div class="modal-rankings">
                    <h4>当前排名</h4>
                    <div class="rankings-grid">
                        <div class="ranking-item-small">
                            <span class="ranking-label">热播榜</span>
                            <span class="ranking-value">第${hotRank || '-'}名</span>
                        </div>
                        <div class="ranking-item-small">
                            <span class="ranking-label">上升榜</span>
                            <span class="ranking-value">第${risingRank || '-'}名</span>
                        </div>
                        <div class="ranking-item-small">
                            <span class="ranking-label">经典榜</span>
                            <span class="ranking-value">第${classicRank || '-'}名</span>
                        </div>
                    </div>
                </div>
                <div class="modal-meta">
                    <div class="modal-meta-item">
                        <span class="modal-meta-label">主演：</span>
                        <span>${show.actors.join('、')}</span>
                    </div>
                </div>
                <div class="modal-description">
                    <h4>剧情简介</h4>
                    <p>${show.description || '暂无简介'}</p>
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

// 执行搜索
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();

    if (!query) {
        // 如果搜索框为空，恢复当前数据显示
        updateRankingList();
        updateDetailsGrid();
        return;
    }

    // 显示加载状态
    const rankingList = document.getElementById('rankingList');
    const detailsGrid = document.getElementById('detailsGrid');

    rankingList.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 搜索中...</div>';
    detailsGrid.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>';

    // 模拟异步搜索
    setTimeout(() => {
        const lowerQuery = query.toLowerCase();
        const searchResults = currentData.filter(show =>
            show.title.toLowerCase().includes(lowerQuery) ||
            show.genre.toLowerCase().includes(lowerQuery) ||
            show.director.toLowerCase().includes(lowerQuery) ||
            show.actors.some(actor => actor.toLowerCase().includes(lowerQuery))
        );

        // 更新排行榜为搜索结果
        if (searchResults.length > 0) {
            rankingList.innerHTML = searchResults.map((show, index) => {
                const itemHTML = createRankingItemHTML(show, index);
                return `<div class="ranking-item">${itemHTML}</div>`;
            }).join('');
        } else {
            rankingList.innerHTML = `
                <div style="text-align: center; padding: 40px;">
                    <i class="fas fa-search" style="font-size: 3em; color: #ccc; margin-bottom: 10px;"></i>
                    <p>没有找到相关电视剧</p>
                </div>
            `;
        }

        // 更新详情网格为搜索结果
        if (searchResults.length > 0) {
            detailsGrid.innerHTML = searchResults.map(show => createDetailCardHTML(show)).join('');
        } else {
            detailsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                    <i class="fas fa-search" style="font-size: 3em; color: #ccc; margin-bottom: 10px;"></i>
                    <p>没有找到相关电视剧</p>
                </div>
            `;
        }
    }, 500);
}

// 导出数据功能
function exportData() {
    const exportBtn = document.getElementById('exportBtn');
    const originalContent = exportBtn.innerHTML;

    // 显示导出状态
    exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 导出中...';
    exportBtn.disabled = true;

    setTimeout(() => {
        let csvContent = '';
        const headers = ['ID', '剧名', '平台', '评分', '类型', '导演', '上映日期', '主演'];

        const rows = currentData.map(show => [
            show.id,
            `"${show.title}"`,
            `"${getPlatformDisplayName(show.platform)}"`,
            show.rating > 0 ? show.rating : 'N/A',
            `"${show.genre}"`,
            `"${show.director}"`,
            show.releaseDate,
            `"${show.actors.join('、')}"`
        ]);

        csvContent = headers.join(',') + '\n';
        csvContent += rows.map(row => row.join(',')).join('\n');

        // 创建下载链接
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        const platformName = getPlatformName(currentPlatform);
        const typeName = RANK_TYPE_NAME_MAP[currentRankTypeCode] || '全部';
        link.setAttribute('download', `电视剧收视数据_${platformName}_${typeName}_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // 恢复按钮状态
        exportBtn.innerHTML = originalContent;
        exportBtn.disabled = false;

        // 显示成功提示
        showToast('数据导出成功！');
    }, 1000);
}

// 初始化电视剧选择列表
function initializeShowSelector() {
    const showSelect = document.getElementById('showSelect');
    const shows = [...currentData];

    // 清空现有选项
    showSelect.innerHTML = '<option value="">-- 请选择电视剧 --</option>';

    if (shows.length === 0) {
        return;
    }

    // 按平台分组添加选项
    const platforms = ['iqiyi', 'youku', 'tencent', 'mango'];

    platforms.forEach(platform => {
        const platformShows = shows.filter(show => {
            const showPlatforms = Array.isArray(show.platform) ? show.platform : [show.platform];
            return showPlatforms.includes(platform);
        });
        if (platformShows.length > 0) {
            const optgroup = document.createElement('optgroup');
            optgroup.label = getPlatformName(platform);

            // 按sort排序
            const sortedShows = platformShows.sort((a, b) => (a.ranking?.hot || 0) - (b.ranking?.hot || 0));

            sortedShows.forEach(show => {
                const option = document.createElement('option');
                option.value = show.id;
                option.textContent = show.title;
                optgroup.appendChild(option);
            });

            showSelect.appendChild(optgroup);
        }
    });
}

// 显示电视剧趋势
function showShowTrend() {
    const showSelect = document.getElementById('showSelect');
    const showId = parseInt(showSelect.value);

    if (!showId) {
        showToast('请先选择电视剧', 'error');
        return;
    }

    const showTrendContainer = document.getElementById('showTrendChartContainer');
    showTrendContainer.style.display = 'block';

    // 初始化或更新趋势图
    chartManager.initShowTrendChart('showTrendChart', showId);

    // 滚动到趋势图
    showTrendContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

    showToast(`正在查看《${currentData.find(s => s.id === showId).title}》的收视趋势`);
}

// 停止实时更新
function stopRealTimeUpdates() {
    if (realtimeUpdateInterval) {
        clearInterval(realtimeUpdateInterval);
        realtimeUpdateInterval = null;
    }
    if (ratingUpdateInterval) {
        clearInterval(ratingUpdateInterval);
        ratingUpdateInterval = null;
    }
}

/**
 * 启动实时数据更新
 * 模拟实时数据变化效果
 */
function startRealTimeUpdates() {
    // 每30秒更新一次排行榜
    realtimeUpdateInterval = setInterval(() => {
        updateRankingList();
        updateDetailsGrid();
        updateCharts();
    }, 30000);
}

// 显示提示消息
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    // 根据类型设置样式
    const bgColor = type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db';
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// 演员详情模态框（暂时禁用）
function showActorDetail(actorName) {
    showToast('演员详情功能暂不可用', 'info');
}
