// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

// Testimonials: crossfade every 5 seconds, paused while hovered or focused
const quotes = document.querySelector('.quotes');
if (quotes) {
  const slides = [...quotes.querySelectorAll('.slide')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  const go = (step) => {
    slides[current].classList.remove('on');
    current = (current + step + slides.length) % slides.length;
    slides[current].classList.add('on');
  };
  let timer;
  const stop = () => clearInterval(timer);
  const start = () => {
    stop();
    if (!still.matches) timer = setInterval(go, 5000, 1);
  };
  quotes.querySelector('.prev').addEventListener('click', () => go(-1));
  quotes.querySelector('.next').addEventListener('click', () => go(1));
  quotes.addEventListener('mouseenter', stop);
  quotes.addEventListener('mouseleave', start);
  quotes.addEventListener('focusin', stop);
  quotes.addEventListener('focusout', start);
  start();
}
