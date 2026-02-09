// GitHub文件上传脚本
const fs = require('fs');
const path = require('path');
const https = require('https');
const querystring = require('querystring');

// GitHub配置
const GITHUB_TOKEN = 'YOUR_GITHUB_TOKEN_HERE'; // 替换为你的GitHub Token
const GITHUB_USER = 'Kklaus993';
const GITHUB_REPO = 'tv-rank';

// 需要上传的文件列表
const files = [
    { path: 'index.html', content: fs.readFileSync('index.html', 'utf8') },
    { path: 'css/style.css', content: fs.readFileSync('css/style.css', 'utf8') },
    { path: 'js/data.js', content: fs.readFileSync('js/data.js', 'utf8') },
    { path: 'js/data-manager.js', content: fs.readFileSync('js/data-manager.js', 'utf8') },
    { path: 'js/chart-manager.js', content: fs.readFileSync('js/chart-manager.js', 'utf8') },
    { path: 'js/api.js', content: fs.readFileSync('js/api.js', 'utf8') },
    { path: 'js/main.js', content: fs.readFileSync('js/main.js', 'utf8') }
];

// 上传函数
function uploadFile(file) {
    return new Promise((resolve, reject) => {
        const contentBase64 = Buffer.from(file.content).toString('base64');
        const data = JSON.stringify({
            message: `Add ${file.path}`,
            content: contentBase64
        });

        const options = {
            hostname: 'api.github.com',
            path: `/repos/${GITHUB_USER}/${GITHUB_REPO}/contents/${file.path}`,
            method: 'PUT',
            headers: {
                'Authorization': `token ${GITHUB_TOKEN}`,
                'User-Agent': 'GitHub-Upload-Script',
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };

        const req = https.request(options, (res) => {
            let responseData = '';
            res.on('data', chunk => responseData += chunk);
            res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    console.log(`✅ ${file.path} 上传成功`);
                    resolve(JSON.parse(responseData));
                } else {
                    console.log(`❌ ${file.path} 上传失败: ${res.statusCode}`);
                    reject(new Error(JSON.parse(responseData).message));
                }
            });
        });

        req.on('error', reject);
        req.write(data);
        req.end();
    });
}

// 依次上传所有文件
async function uploadAllFiles() {
    console.log('开始上传文件到GitHub...\n');
    
    for (const file of files) {
        try {
            await uploadFile(file);
            // 稍等一下避免速率限制
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (error) {
            console.error(`错误: ${error.message}`);
        }
    }
    
    console.log('\n上传完成！');
}

uploadAllFiles();
