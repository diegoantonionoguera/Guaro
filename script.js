// flag progress bar
const fy = document.getElementById('fy');
const fb = document.getElementById('fb');
const fr = document.getElementById('fr');

function updateBar() {
  const h = document.documentElement;
  const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  const seg = Math.min(Math.max(pct, 0), 100);
  fy.style.width = Math.min(seg * 3, 100) + '%';
  fb.style.width = Math.min(Math.max(seg * 3 - 100, 0), 100) + '%';
  fr.style.width = Math.min(Math.max(seg * 3 - 200, 0), 100) + '%';
}
document.addEventListener('scroll', updateBar);
updateBar();

// nav dots
const sections = [...document.querySelectorAll('section')];
const nav = document.getElementById('navdots');
sections.forEach((s) => {
  const b = document.createElement('button');
  b.title = s.id;
  b.onclick = () => s.scrollIntoView({ behavior: 'smooth' });
  nav.appendChild(b);
});
const dots = [...nav.children];
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      const idx = sections.indexOf(e.target);
      dots.forEach((d) => d.classList.remove('active'));
      dots[idx].classList.add('active');
    }
  });
}, { threshold: 0.5 });
sections.forEach((s) => io.observe(s));

// whatsapp bubble reveal
const waBubble = document.getElementById('waBubble');
const waIo = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      setTimeout(() => waBubble.classList.add('show'), 400);
    }
  });
}, { threshold: 0.4 });
waIo.observe(document.getElementById('waphone'));

// copy link
function copyLink() {
  const text = document.getElementById('waLink').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = 'link copiado ✓';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'copiar link';
      btn.classList.remove('copied');
    }, 1800);
  });
}

// copy prompt
const copyPromptBtn = document.getElementById('copyPromptBtn');
if (copyPromptBtn) {
  copyPromptBtn.addEventListener('click', () => {
    const text = document.getElementById('promptCode').textContent;
    navigator.clipboard.writeText(text).then(() => {
      copyPromptBtn.textContent = 'copiado ✓';
      copyPromptBtn.classList.add('copied');
      setTimeout(() => {
        copyPromptBtn.textContent = 'copiar prompt';
        copyPromptBtn.classList.remove('copied');
      }, 1600);
    });
  });
}

// ensure first nav dot active on load
window.addEventListener('load', () => {
  const dots = [...document.getElementById('navdots').children];
  if (dots.length) { dots[0].classList.add('active'); }
});
