(function() {
  const slider = document.getElementById('simple-slider');
  const slidesWrap = slider.querySelector('.slides');
  const slides = slider.querySelectorAll('.slide');
  const prev = slider.querySelector('.prev');
  const next = slider.querySelector('.next');
  const dotsContainer = document.getElementById('slider-dots');
  let index = 0;
  const total = slides.length;

  function goTo(i) {
    index = (i + total) % total;
    slidesWrap.style.transform = 'translateX(' + (-index * 100) + '%)';
    updateDots();
  }

  function nextSlide() { goTo(index + 1); }
  function prevSlide() { goTo(index - 1); }

  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  prev.addEventListener('click', prevSlide);
  next.addEventListener('click', nextSlide);

  let autoplay = setInterval(nextSlide, 4500);
  slider.addEventListener('mouseenter', () => clearInterval(autoplay));
  slider.addEventListener('mouseleave', () => autoplay = setInterval(nextSlide, 4500));

  goTo(0);
})();
