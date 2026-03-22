// Photographer Booking Website - Enhanced JS
// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initThemeToggle();
  initSliders();
  initLightbox();
  initForms();
  initScrollAnimations();
});

// Navigation
function initNav() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close on link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
}

// Smooth scrolling
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Theme Toggle
function initThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });

    // Load saved theme
    if (localStorage.getItem('darkMode') === 'true') {
      document.body.classList.add('dark-mode');
    }
  }
}

// Sliders/Carousels
function initSliders() {
  const sliders = document.querySelectorAll('.slider');
  sliders.forEach(slider => {
    const track = slider.querySelector('.slider-track');
    const slides = slider.querySelectorAll('.slide');
    let current = 0;

    function nextSlide() {
      current = (current + 1) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
    }

    setInterval(nextSlide, 5000);

    // Dots navigation (if present)
    const dots = slider.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        current = index;
        track.style.transform = `translateX(-${current * 100}%)`;
      });
    });
  });
}

// Lightbox Gallery
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox img');
  const closeBtn = document.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.dataset.src || item.style.backgroundImage.slice(5, -2);
      lightbox.classList.add('active');
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });
}

// Forms
function initForms() {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Simulate submission
      const submitBtn = form.querySelector('button[type=\"submit\"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        alert('Thank you! Your booking request has been sent. We\'ll contact you within 24 hours.');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  });

  // Category-specific form logic
  const categorySelect = document.querySelector('#event-type');
  if (categorySelect) {
    categorySelect.addEventListener('change', (e) => {
      const pricing = document.querySelector('#pricing-info');
      const prices = {
        wedding: 'Starting at $2500',
        birthday: 'Starting at $800',
        events: 'Starting at $1200',
        portraits: 'Starting at $300'
      };
      pricing.textContent = prices[e.target.value] || '';
    });
  }
}

// Scroll Animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .gallery-item, .testimonial').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(el);
  });
}

// Header scroll effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 100) {
    nav.style.background = 'rgba(255,255,255,0.98)';
  } else {
    nav.style.background = 'rgba(255,255,255,0.95)';
  }
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

