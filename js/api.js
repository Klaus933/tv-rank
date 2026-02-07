// API 配置
const API_CONFIG = {
    baseUrl: 'http://10.102.145.105:8080/vgs-center-api',
    partnerCode: 'COS_TEST',
    timeout: 10000
};

// 平台代码映射（新）
const PLATFORM_CODE_MAP = {
    'iqiyi': 'IQIYI',
    'youku': 'YOUKU',
    'tencent': 'TENCENT',
    'mango': 'MANGO'
};

// 榜单类型代码映射
const RANK_TYPE_CODE_MAP = {
    'all': 'all',
    'dian_shi_ju': 'IQIYI_RANK_DIAN_SHI_JU',
    'zong_yi': 'IQIYI_RANK_ZONG_YI',
    'dian_ying': 'IQIYI_RANK_DIAN_YING',
    'dong_man': 'IQIYI_RANK_DONG_MAN',
    'ji_lu_pian': 'IQIYI_RANK_JI_LU_PIAN',
    'child': 'IQIYI_RANK_CHILD'
};

// 榜单类型名称映射
const RANK_TYPE_NAME_MAP = {
    'all': '全部',
    'dian_shi_ju': '电视剧',
    'zong_yi': '综艺',
    'dian_ying': '电影',
    'dong_man': '动漫',
    'ji_lu_pian': '纪录片',
    'child': '少儿'
};

// 平台名称映射
const PLATFORM_NAME_MAP = {
    'all': '全部平台',
    'iqiyi': '爱奇艺',
    'youku': '优酷',
    'tencent': '腾讯视频',
    'mango': '芒果TV'
};

// 榜单类型缓存
let rankTypesCache = new Map();
// 榜单数据缓存
let rankDataCache = new Map();

// API 请求封装
async function apiRequest(url, options = {}) {
    const defaultOptions = {
        method: 'GET',
        headers: {
            'User-Agent': 'Apifox/1.0.0 (https://apifox.com)',
            'Accept': '*/*',
            'Host': '10.102.145.105:8080',
            'Connection': 'keep-alive',
            ...options.headers
        },
        ...options
    };

    try {
        const response = await fetch(url, defaultOptions);

        // 检查响应是否成功
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.code === 200 && data.success) {
            return data.result;
        } else {
            console.error('API Error:', data.message);
            throw new Error(data.message || 'API请求失败');
        }
    } catch (error) {
        console.error('Request Error:', error);

        // 如果是CORS错误，给出更详细的提示
        if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
            console.warn('检测到CORS跨域错误，可能原因：');
            console.warn('1. 直接打开了HTML文件（file://协议），请使用本地服务器运行');
            console.warn('2. API服务器未设置CORS头');
            throw new Error('CORS跨域错误：请使用本地服务器运行本页面');
        }

        throw error;
    }
}

// 获取指定平台的榜单类型
async function getRankTypesBySource(source) {
    if (!source || source === 'all') {
        return [];
    }

    const url = `${API_CONFIG.baseUrl}/api/rank/types?source=${source}&partnerCode=${API_CONFIG.partnerCode}`;
    return await apiRequest(url);
}

// 根据平台和类型查询榜单列表（支持分页）
async function searchRankList(source, type, startDate, endDate, current = 1, size = 50) {
    if (!source || !type) {
        console.warn('searchRankList: source or type is missing');
        return { records: [], total: 0, current: 1, pages: 1, size: 50 };
    }

    const url = `${API_CONFIG.baseUrl}/api/rank/search?partnerCode=${API_CONFIG.partnerCode}`;

    const requestBody = {
        source: source,
        type: type,
        startDate: startDate,
        endDate: endDate
    };

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Apifox/1.0.0 (https://apifox.com)',
            'Accept': '*/*',
            'Host': '10.102.145.105:8080',
            'Connection': 'keep-alive'
        },
        body: JSON.stringify(requestBody)
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();

        if (data.code === 200 && data.success) {
            const result = data.result;
            return {
                records: result.records || [],
                total: result.total || 0,
                current: result.current || 1,
                pages: result.pages || 1,
                size: result.size || 50
            };
        } else {
            console.error('API Error:', data.message);
            throw new Error(data.message || 'API请求失败');
        }
    } catch (error) {
        console.error('Request Error:', error);
        throw error;
    }
}

// 获取今天的日期（格式：YYYY-MM-DD）
function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 获取昨天的日期（格式：YYYY-MM-DD）
function getYesterdayDate() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const year = yesterday.getFullYear();
    const month = String(yesterday.getMonth() + 1).padStart(2, '0');
    const day = String(yesterday.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 获取平台名称
function getPlatformName(platformCode) {
    return PLATFORM_NAME_MAP[platformCode] || platformCode;
}

// 清除榜单类型缓存
function clearRankTypesCache() {
    rankTypesCache.clear();
}

// 清除榜单数据缓存
function clearRankDataCache() {
    rankDataCache.clear();
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getRankTypesBySource,
        searchRankList,
        getTodayDate,
        getYesterdayDate,
        getPlatformName,
        clearRankTypesCache,
        clearRankDataCache,
        PLATFORM_CODE_MAP,
        RANK_TYPE_CODE_MAP,
        RANK_TYPE_NAME_MAP,
        PLATFORM_NAME_MAP
    };
}

// 浏览器环境：将函数和常量暴露到全局
if (typeof window !== 'undefined') {
    window.getRankTypesBySource = getRankTypesBySource;
    window.searchRankList = searchRankList;
    window.getTodayDate = getTodayDate;
    window.getYesterdayDate = getYesterdayDate;
    window.getPlatformName = getPlatformName;
    window.clearRankTypesCache = clearRankTypesCache;
    window.clearRankDataCache = clearRankDataCache;
    window.PLATFORM_CODE_MAP = PLATFORM_CODE_MAP;
    window.RANK_TYPE_CODE_MAP = RANK_TYPE_CODE_MAP;
    window.RANK_TYPE_NAME_MAP = RANK_TYPE_NAME_MAP;
    window.PLATFORM_NAME_MAP = PLATFORM_NAME_MAP;
}
