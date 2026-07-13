

document.addEventListener('DOMContentLoaded', function () {

  const texts = [
    'MERN Stack Developer | C++ Programmer | 3rd Year CSE Student',
    'Full-Stack Developer | Problem Solver | IUPC Winner'
  ];
  let idx = 0,
    charIdx = 0,
    isDeleting = false;
  const typedSpan = document.getElementById('typed-text');

  function typeEffect() {
    const current = texts[idx];
    if (!isDeleting) {
      typedSpan.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
      }
      setTimeout(typeEffect, 60);
    } else {
      typedSpan.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        isDeleting = false;
        idx = (idx + 1) % texts.length;
        setTimeout(typeEffect, 300);
        return;
      }
      setTimeout(typeEffect, 30);
    }
  }
  typeEffect();


  const reveals = document.querySelectorAll('.reveal');
  function revealCheck() {
    const windowHeight = window.innerHeight;
    reveals.forEach(function (el) {
      const top = el.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', revealCheck);
  revealCheck();


  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const backTop = document.getElementById('backTop');

  window.addEventListener('scroll', function () {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });


    if (window.scrollY > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  });

  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});