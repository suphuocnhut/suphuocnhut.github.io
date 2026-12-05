const entries = document.querySelector('#entries');
const modes = document.querySelectorAll('[data-mode]');
for (const button of modes) {
  button.addEventListener('click', () => {
    entries.classList.toggle('compact', button.dataset.mode === 'compact');
    for (const other of modes) other.setAttribute('aria-pressed', String(other === button));
  });
}
let size = 22;
for (const button of document.querySelectorAll('[data-size]')) {
  button.addEventListener('click', () => {
    const delta = Number(button.dataset.size);
    size = delta ? Math.max(16, Math.min(32, size + delta)) : 22;
    document.querySelector('.prose').style.fontSize = size + 'px';
  });
}
