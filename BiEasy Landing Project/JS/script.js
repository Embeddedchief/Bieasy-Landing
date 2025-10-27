/* script.js
   Basic interactions:
   - mobile nav toggle
   - screenshot carousel
   - contact form basic handler
*/

// NAV TOGGLE
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle && navToggle.addEventListener('click', () => {
  if (mainNav.style.display === 'flex') mainNav.style.display = 'none';
  else mainNav.style.display = 'flex';
});

// SIMPLE CAROUSEL
(function(){
  const carousel = document.getElementById('screenshotCarousel');
  if (!carousel) return;

  const items = Array.from(carousel.querySelectorAll('.carousel-item'));
  const btnPrev = carousel.querySelector('.carousel-btn.prev');
  const btnNext = carousel.querySelector('.carousel-btn.next');

  let activeIndex = items.findIndex(i => i.classList.contains('active'));
  if (activeIndex < 0) activeIndex = 1; // default center

  function refresh(){
    items.forEach((it, idx) => {
      it.classList.toggle('active', idx === activeIndex);
    });
    // scroll to center item
    const stage = carousel.querySelector('.carousel-stage');
    const active = items[activeIndex];
    stage.scrollLeft = active.offsetLeft - (stage.clientWidth - active.clientWidth)/2;
  }

  btnPrev.addEventListener('click', () => {
    activeIndex = Math.max(0, activeIndex - 1);
    refresh();
  });
  btnNext.addEventListener('click', () => {
    activeIndex = Math.min(items.length - 1, activeIndex + 1);
    refresh();
  });

  // keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') btnPrev.click();
    if (e.key === 'ArrowRight') btnNext.click();
  });

  // initial
  setTimeout(refresh, 50);
})();

// CONTACT FORM (basic local handler)
const contactForm = document.getElementById('contactForm');
if (contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    // For now just show a friendly message. Hook to your backend or email service later.
    alert('Thanks, ' + (data.name || 'there') + '! Your message has been received.');
    contactForm.reset();
  });
}
