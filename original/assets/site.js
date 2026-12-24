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

// Blog: filter by category from the address, e.g. blog.html#insurance
const cards = [...document.querySelectorAll('.card')];
if (cards.length) {
  const filter = () => {
    const links = [...document.querySelectorAll('.cats a')];
    const active = links.find((a) => a.hash === location.hash) || links[0];
    links.forEach((a) => {
      if (a === active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    cards.forEach((card) => {
      card.hidden = active !== links[0] && '#' + card.dataset.category !== active.hash;
    });
  };
  addEventListener('hashchange', filter);
  filter();
}

// Contact: open the visitor's mail app with the message filled in
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = `${data.get('First name')} ${data.get('Last name')}`;
    const subject = data.get('Subject') || `Website message from ${name}`;
    const body = `${data.get('Message')}\n\n${name}\n${data.get('Email')}`;
    location.href = `${form.getAttribute('action')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
