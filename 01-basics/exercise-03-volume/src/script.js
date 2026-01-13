// 顯示當前時間
function updateTime() {
    const timeElement = document.getElementById('time');
    const now = new Date();
    timeElement.textContent = now.toLocaleString('zh-TW');
}

// 每秒更新時間
updateTime();
setInterval(updateTime, 1000);

// 頁面載入提示
console.log('🔄 Volume 掛載測試頁面已載入');
console.log('💡 修改 src/ 目錄下的文件，刷新頁面即可看到變化！');
console.log('📂 無需重新構建鏡像或重啟容器');
