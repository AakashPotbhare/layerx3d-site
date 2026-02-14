const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
const header = document.querySelector('.site-header');
const links = document.querySelectorAll('.nav-list a');
const sections = document.querySelectorAll('section');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxTitle = lightbox.querySelector('h3');
const lightboxDetail = lightbox.querySelector('.detail');
const lightboxClose = document.querySelector('.lightbox__close');
const galleryItems = document.querySelectorAll('.gallery__item');
const orderForm = document.getElementById('order-form');
const statusText = document.querySelector('.form-status');
const yearSpan = document.getElementById('year');

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navList.classList.toggle('open');
});

links.forEach((link) => link.addEventListener('click', () => {
  navList.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        document.querySelectorAll('.nav-list a').forEach((a) => a.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-list a[href="#${id}"]`);
        activeLink?.classList.add('active');
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach((section) => observer.observe(section));

document.querySelectorAll('[data-animate]').forEach((element) => {
  const animObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  animObs.observe(element);
});

function openLightbox(figure) {
  const img = figure.querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxTitle.textContent = figure.dataset.title || 'LayerX3_D';
  const material = figure.dataset.material ? `Material: ${figure.dataset.material}` : '';
  const size = figure.dataset.size ? ` • Size: ${figure.dataset.size}` : '';
  lightboxDetail.textContent = `${material}${size}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

galleryItems.forEach((figure) => {
  figure.addEventListener('click', () => openLightbox(figure));
});

lightboxClose?.addEventListener('click', () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

yearSpan.textContent = new Date().getFullYear();

orderForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  statusText.textContent = 'Opening your mail app…';
  const formData = new FormData(orderForm);
  const subject = encodeURIComponent('LayerX3_D custom print request');
  const body = encodeURIComponent(`Name: ${formData.get('name')}
Email: ${formData.get('email')}
Phone: ${formData.get('phone') || 'n/a'}
\nProject Details:\n${formData.get('message')}`);
  window.location.href = `mailto:layerx3d@gmail.com?subject=${subject}&body=${body}`;
  setTimeout(() => {
    statusText.textContent = 'If your email client did not open, please email layerx3d@gmail.com directly.';
  }, 1500);
});
