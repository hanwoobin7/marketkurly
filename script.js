// 탭 전환 (마켓컬리 / 뷰티컬리)
function switchTab(tab) {
  const market = document.getElementById('market');
  const beauty = document.getElementById('beauty');
  if (tab === 'market') {
    market.classList.add('active');
    beauty.classList.remove('active');
  } else {
    beauty.classList.add('active');
    market.classList.remove('active');
  }
}

// --- 슬라이더 ---
document.addEventListener("DOMContentLoaded", function () {
  const bannerWrapper = document.querySelector('.banner-wrapper');
  const banners = document.querySelectorAll('.banner-wrapper img');
  let currentIndex = 0;

  function showSlide(index) {
    bannerWrapper.style.transform = `translateX(-${index * 100}%)`;
    bannerWrapper.style.transition = 'transform 0.6s ease';
  }

  // 3초마다 자동 슬라이드
  setInterval(() => {
    currentIndex = (currentIndex + 1) % banners.length;
    showSlide(currentIndex);
  }, 3000);
});
