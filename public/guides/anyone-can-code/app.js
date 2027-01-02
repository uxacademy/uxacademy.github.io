(() => {
  const body = document.querySelector('.faq-guide');
  const pages = [...document.querySelectorAll('[data-page]')];
  const links = [...document.querySelectorAll('#nav a')];
  const prev = document.querySelector('#prev');
  const next = document.querySelector('#next');
  const counter = document.querySelector('#counter');
  function setting(key, value) {
    body.dataset[key] = value;
    document.querySelectorAll(`[data-setting="${key}"]`).forEach(button => button.setAttribute('aria-pressed', String(button.dataset.value === value)));
    try { localStorage.setItem(`beginner-${key}`, value); } catch (_) {}
  }
  for (const [key, allowed] of Object.entries({os:['mac','windows'], agent:['claude','codex']})) {
    let value; try { value = localStorage.getItem(`beginner-${key}`); } catch (_) {}
    setting(key, allowed.includes(value) ? value : allowed[0]);
  }
  document.querySelectorAll('[data-setting]').forEach(button => button.addEventListener('click', () => setting(button.dataset.setting, button.dataset.value)));
  function showPage() {
    const id = decodeURIComponent(location.hash.slice(1)) || 'start';
    let index = pages.findIndex(page => page.dataset.page === id); if (index < 0) index = 0;
    pages.forEach((page, i) => page.hidden = i !== index);
    links.forEach((link, i) => { link.classList.toggle('active', i === index); if (i === index) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current'); });
    prev.href = '#' + pages[Math.max(0,index-1)].dataset.page;
    next.href = '#' + pages[Math.min(pages.length-1,index+1)].dataset.page;
    prev.style.visibility = index === 0 ? 'hidden' : 'visible';
    next.style.visibility = index === pages.length - 1 ? 'hidden' : 'visible';
    counter.textContent = `${String(index+1).padStart(2,'0')} / ${pages.length}`;
    window.scrollTo({top:0,behavior:'instant'});
  }
  window.addEventListener('hashchange', showPage); showPage();
  document.querySelectorAll('.code button, .prompt button').forEach(button => button.addEventListener('click', async () => {
    const value = button.closest('.code, .prompt').querySelector('pre').textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else { const area = document.createElement('textarea'); area.value = value; area.style.position='fixed'; area.style.left='-9999px'; document.body.appendChild(area); area.select(); if (!document.execCommand('copy')) throw Error('copy'); area.remove(); }
      const original = button.textContent; button.textContent = 'คัดลอกแล้ว ✓'; setTimeout(() => {button.textContent=original}, 1800);
    } catch (_) { button.textContent='เลือกข้อความเพื่อคัดลอก'; }
  }));
})();
