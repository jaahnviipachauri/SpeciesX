// SMOOTH SCROLLING

document.querySelectorAll('a').forEach(anchor => {

  anchor.addEventListener('click', function (e) {

    e.preventDefault();

    const target = document.querySelector(
      this.getAttribute('href')
    );

    if (target) {

      target.scrollIntoView({
        behavior: 'smooth'
      });

    }

  });

});


// FADE-IN ANIMATION ON SCROLL

const animatedCards = document.querySelectorAll(
  '.stat-card, .why-card, .service-card, .species-card'
);

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';

    }

  });

}, {
  threshold: 0.2
});

animatedCards.forEach((card) => {

  card.style.opacity = '0';
  card.style.transform = 'translateY(50px)';
  card.style.transition = 'all 0.8s ease';

  observer.observe(card);

});


// NAVBAR BACKGROUND CHANGE ON SCROLL

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

  if (window.scrollY > 50) {

    navbar.style.background = 'rgba(0,0,0,0.9)';
    navbar.style.backdropFilter = 'blur(15px)';

  } else {

    navbar.style.background = 'rgba(0,0,0,0.6)';
    navbar.style.backdropFilter = 'blur(12px)';

  }

});


// BUTTON HOVER EFFECT

const buttons = document.querySelectorAll(
  '.primary-btn, .secondary-btn'
);

buttons.forEach((button) => {

  button.addEventListener('mouseenter', () => {

    button.style.transform = 'translateY(-5px)';

  });

  button.addEventListener('mouseleave', () => {

    button.style.transform = 'translateY(0px)';

  });

});


// SPECIES IMAGE PARALLAX EFFECT

const speciesImages = document.querySelectorAll('.species-card img');

speciesImages.forEach((image) => {

  image.addEventListener('mousemove', (e) => {

    const x = e.offsetX;
    const y = e.offsetY;

    image.style.transform = `
      scale(1.08)
      translate(
        ${x * 0.01}px,
        ${y * 0.01}px
      )
    `;

  });

  image.addEventListener('mouseleave', () => {

    image.style.transform = 'scale(1)';

  });

});


// HERO TEXT APPEAR ANIMATION

window.addEventListener('load', () => {

  const heroContent = document.querySelector('.hero-content');

  heroContent.style.opacity = '0';
  heroContent.style.transform = 'translateY(40px)';

  setTimeout(() => {

    heroContent.style.transition = 'all 1.2s ease';

    heroContent.style.opacity = '1';
    heroContent.style.transform = 'translateY(0px)';

  }, 200);

});