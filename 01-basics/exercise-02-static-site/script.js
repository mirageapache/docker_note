function showMessage() {
    const messageElement = document.getElementById('message');
    const messages = [
        '✨ Docker 容器中的 JavaScript 正常運行！',
        '🚀 容器化應用部署成功！',
        '🎯 你已經掌握了 Docker 基礎！',
        '💪 繼續加油，探索更多 Docker 功能！'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    messageElement.textContent = randomMessage;
    
    // 添加動畫效果
    messageElement.style.animation = 'none';
    setTimeout(() => {
        messageElement.style.animation = 'pulse 0.5s ease';
    }, 10);
}

// 顯示容器啟動時間
window.addEventListener('load', () => {
    console.log('🐳 Docker 容器應用已成功載入！');
    console.log('📅 載入時間：', new Date().toLocaleString('zh-TW'));
});

// 添加 CSS 動畫
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
`;
document.head.appendChild(style);
