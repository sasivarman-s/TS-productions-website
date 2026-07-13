// ===================== CLAPPERBOARD INTRO SEQUENCE =====================
(function () {
  const intro = document.getElementById('slate-intro');
  const rig = document.getElementById('slate-rig');
  const stick = document.getElementById('clap-stick');
  const flash = document.getElementById('flash');
  const status = document.getElementById('slate-status');
  const site = document.getElementById('site');
  const skipBtn = document.getElementById('skip-intro');

  let finished = false;

  function revealSite() {
    if (finished) return;
    finished = true;
    intro.classList.add('hide');
    site.classList.add('show');
    document.body.style.overflow = '';
    setTimeout(() => { intro.style.display = 'none'; }, 650);
  }

  function playSequence() {
    // Respect reduced-motion preference: skip straight to content
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealSite();
      return;
    }

    document.body.style.overflow = 'hidden';

    // 1. Let the slate settle in, then clap shut
    setTimeout(() => {
      stick.classList.add('clapped');
      flash.classList.add('flash-pop');
      if (status) status.textContent = 'Action!';
    }, 1100);

    // 2. Hold on the closed slate briefly, then exit
    setTimeout(() => {
      rig.classList.add('rig-out');
    }, 1550);

    // 3. Reveal the site
    setTimeout(revealSite, 2000);
  }

  skipBtn.addEventListener('click', revealSite);
  playSequence();
})();

// ===================== SCROLL REVEAL =====================
(function () {
  const items = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window) || items.length === 0) {
    items.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
})();

// ===================== FOOTER YEAR =====================
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();


/*
 * ===================== ADDING NEW REELS / VIDEOS =====================
 * This site has no admin panel or database — updates are made directly
 * in index.html. To add a real Instagram reel or YouTube video later:
 *
 * INSTAGRAM REEL:
 *   Find the card's <iframe class="reel-iframe" ...> in the
 *   "Instagram Reels" section and set its src to:
 *   https://www.instagram.com/reel/REEL_ID/embed
 *   (REEL_ID comes from the reel's own URL)
 *
 * YOUTUBE VIDEO:
 *   Find the card's <iframe class="reel-iframe" ...> in the
 *   "YouTube Films" section and set its src to:
 *   https://www.youtube.com/embed/VIDEO_ID
 *   (VIDEO_ID comes from the video's own URL, after "v=")
 *
 * Once a real src is set, the placeholder play icon behind it
 * is simply covered and can be left as-is.
 */

