/**
 * Gubbi Downloader - Main Site Scripts
 * Author: thehindusthani
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initHeaderScroll();
  initFAQAccordions();
  initFAQSearch();
  initScreenshotCarousel();
  initContactForm();
  initScrollReveal();
  initServiceWorker();
  initActiveNavLink();
});

/* --- Theme Manager (Light/Dark Mode) --- */
function initTheme() {
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;

  // Check saved choice or system default
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    document.body.classList.add('light-mode');
    updateThemeAria(true);
  } else {
    document.body.classList.remove('light-mode');
    updateThemeAria(false);
  }

  themeBtn.addEventListener('click', () => {
    const isLightNow = document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', isLightNow ? 'light' : 'dark');
    updateThemeAria(isLightNow);
  });
}

function updateThemeAria(isLight) {
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;
  themeBtn.setAttribute('aria-label', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
}

/* --- Mobile Menu Toggle --- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
  });

  // Close mobile menu on link click
  const navLinks = navMenu.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('active');
    });
  });
}

/* --- Header Scroll Effect --- */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  });
}

/* --- FAQ Accordions --- */
function initFAQAccordions() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other open accordions
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          const otherQ = otherItem.querySelector('.faq-question');
          if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('active');
      question.setAttribute('aria-expanded', !isActive);
    });
  });
}

/* --- Debounce Helper for Performance --- */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/* --- FAQ Search Filtering --- */
function initFAQSearch() {
  const searchInput = document.getElementById('faq-search');
  if (!searchInput) return;

  const faqItems = document.querySelectorAll('.faq-item');

  searchInput.addEventListener('input', debounce((e) => {
    const query = e.target.value.toLowerCase().trim();

    faqItems.forEach(item => {
      const questionText = item.querySelector('.faq-question').textContent.toLowerCase();
      const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();

      if (questionText.includes(query) || answerText.includes(query)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  }, 150));
}

/* --- Screenshot Horizontal Carousel --- */
function initScreenshotCarousel() {
  const track = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  if (!track || !prevBtn || !nextBtn) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    track.style.cursor = 'grabbing';
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });

  track.addEventListener('mouseleave', () => {
    isDown = false;
    track.style.cursor = 'grab';
  });

  track.addEventListener('mouseup', () => {
    isDown = false;
    track.style.cursor = 'grab';
  });

  track.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5; // scroll speed multiplier
    track.scrollLeft = scrollLeft - walk;
  });

  // Button clicks
  const scrollAmount = 280; // approximate slide width + gap
  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
}

/* --- Contact Form Handler --- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showFeedback('Please fill out all fields.', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      return;
    }

    // Mock API Submission - Premium user feedback
    showFeedback('Sending message...', 'success');

    setTimeout(() => {
      showFeedback('Thank you! Your message has been sent successfully.', 'success');
      form.reset();
    }, 1200);
  });

  function showFeedback(text, type) {
    if (!feedback) return;
    feedback.textContent = text;
    feedback.className = `form-feedback ${type}`;
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
}

/* --- Intersection Observer for Scroll Reveals --- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.card, .showcase-graphic, .showcase-content, .security-banner');
  if (!('IntersectionObserver' in window)) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
}

/* --- Active Link Indicator --- */
function initActiveNavLink() {
  const currentUrl = window.location.href;
  const navLinks = document.querySelectorAll('.nav-link');
  
  function getCanonicalPage(pathOrUrl) {
    let path = pathOrUrl;
    if (path.includes('://')) {
      try {
        path = new URL(pathOrUrl).pathname;
      } catch (e) {
        path = pathOrUrl.split('?')[0].split('#')[0];
      }
    } else {
      path = path.split('?')[0].split('#')[0];
    }
    
    const segments = path.split('/').filter(s => s && s !== '.' && s !== '..');
    let lastSegment = segments[segments.length - 1] || '';
    
    if (lastSegment.endsWith('.html')) {
      lastSegment = lastSegment.slice(0, -5);
    }
    
    if (!lastSegment || lastSegment === 'index') {
      return 'home';
    }
    
    return lastSegment.toLowerCase();
  }
  
  const currentCanonical = getCanonicalPage(currentUrl);
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkCanonical = getCanonicalPage(href);
    
    if (currentCanonical === linkCanonical) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* --- PWA Service Worker Registration --- */
function initServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker registered successfully:', reg.scope))
        .catch(err => console.log('Service Worker registration failed:', err));
    });
  }
}
