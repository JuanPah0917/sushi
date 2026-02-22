/* ═══════════════════════════════════════════
   TSUKIMI · main.js
═══════════════════════════════════════════ */

// ── Mobile menu island ──
const hamburger    = document.getElementById('hamburger');
const mobileIsland = document.getElementById('mobileIsland');
const islandClose  = document.getElementById('islandClose');

function openIsland() {
  mobileIsland.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeIsland() {
  mobileIsland.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger  ?.addEventListener('click', openIsland);
islandClose?.addEventListener('click', closeIsland);

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    mobileIsland?.classList.contains('open') &&
    !mobileIsland.contains(e.target) &&
    e.target !== hamburger
  ) closeIsland();
});

// Close on nav link click
document.querySelectorAll('.island-links a').forEach(a =>
  a.addEventListener('click', closeIsland)
);

// ── Navbar scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 80) {
    navbar.style.setProperty('--nav-fade', 'rgba(10,10,10,0.97)');
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ── Intersection observer fade-in ──
const fadeEls = document.querySelectorAll(
  '.historia-text, .historia-visual, .highlight-item, .quote-inner'
);
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'heroFadeIn 0.8s ease both';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  io.observe(el);
});

// ── Gallery drag scroll (menu page) ──
const track      = document.getElementById('galleryTrack');
const arrowLeft  = document.getElementById('galleryLeft');
const arrowRight = document.getElementById('galleryRight');

if (track) {
  let isDown = false;
  let startX, scrollLeft;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    track.classList.add('dragging');
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  document.addEventListener('mouseup', () => {
    isDown = false;
    track.classList.remove('dragging');
  });
  track.addEventListener('mouseleave', () => {
    isDown = false;
    track.classList.remove('dragging');
  });
  track.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft - (x - startX) * 1.4;
  });

  const slideWidth = () => {
    const slide = track.querySelector('.gallery-slide');
    return slide ? slide.offsetWidth + 20 : 300;
  };
  arrowLeft?.addEventListener('click',  () => track.scrollBy({ left: -slideWidth(), behavior: 'smooth' }));
  arrowRight?.addEventListener('click', () => track.scrollBy({ left:  slideWidth(), behavior: 'smooth' }));

  const updateArrows = () => {
    if (!arrowLeft || !arrowRight) return;
    arrowLeft.style.opacity  = track.scrollLeft > 20 ? '1' : '0.3';
    arrowRight.style.opacity = track.scrollLeft < track.scrollWidth - track.clientWidth - 20 ? '1' : '0.3';
  };
  track.addEventListener('scroll', updateArrows, { passive: true });
  updateArrows();
}

// ── Contacto: guest counter ──
const guestMinus = document.getElementById('guestMinus');
const guestPlus  = document.getElementById('guestPlus');
const guestCount = document.getElementById('guestCount');

if (guestCount) {
  let guests = 2;
  guestMinus?.addEventListener('click', () => {
    if (guests > 1) { guests--; guestCount.textContent = guests; }
  });
  guestPlus?.addEventListener('click', () => {
    if (guests < 20) { guests++; guestCount.textContent = guests; }
  });
}

// ── Contacto: occasion tags toggle ──
document.querySelectorAll('.ct-tag-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ct-tag-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ── Contacto: form submit ──
const ctSubmit  = document.getElementById('ctSubmit');
const ctSuccess = document.getElementById('ctSuccess');
const ctForm    = document.querySelector('.ct-form');

ctSubmit?.addEventListener('click', () => {
  if (ctForm && ctSuccess) {
    ctForm.style.opacity = '0';
    ctForm.style.transform = 'translateY(10px)';
    ctForm.style.transition = 'opacity 0.4s, transform 0.4s';
    setTimeout(() => {
      ctForm.style.display = 'none';
      ctSuccess.classList.add('visible');
    }, 400);
  }
});