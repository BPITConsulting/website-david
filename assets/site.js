// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

// Blog: filter by category from the address, e.g. blog.html#insurance
const cards = [...document.querySelectorAll('.post-card')];
if (cards.length) {
  const filter = () => {
    const links = [...document.querySelectorAll('.filters a')];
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
