(() => {
  const notice = document.getElementById('notice');
  if (!window.CMS) {
    notice.textContent = 'Chưa tải được Decap CMS. Xin kiểm tra kết nối rồi tải lại trang.';
    return;
  }
  // Public branch previews must never prompt for GitHub credentials.
  const practice = location.hostname.endsWith('githack.com') ||
    new URLSearchParams(location.search).has('thu');
  if (practice) {
    notice.textContent = 'Phòng thực hành · Bài thử chỉ tồn tại trong phiên này.';
    Object.assign(notice.style, {margin: '0', padding: '6px 16px', textAlign: 'center',
      background: '#f6ecda', color: '#613e32', font: '15px/1.5 Georgia, serif'});
  } else {
    notice.remove();
  }
  window.CMS.init(practice ? {config: {backend: {name: 'test-repo'}}} : {});
})();
