document.querySelectorAll('.accordion__header').forEach(button => {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    
    const currentItem = this.closest('.accordion__item');
    const allItems = document.querySelectorAll('.accordion__item');
    
    const isActive = currentItem.classList.contains('active');
    
    allItems.forEach(item => {
      item.classList.remove('active');
      const icon = item.querySelector('.accordion__icon');
      if (icon) icon.textContent = '+';
    });
    
    if (!isActive) {
      currentItem.classList.add('active');
      this.querySelector('.accordion__icon').textContent = '-';
    }
  });
});

const newsletterForm = document.querySelector('.newsletter__form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const emailInput = this.querySelector('.newsletter__input');
    const email = emailInput.value.trim();
    const submitButton = this.querySelector('.newsletter__btn');
    const originalButtonText = submitButton.textContent;
    
    if (!email) {
      alert('Please enter your email address');
      return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      alert('Please enter a valid email address');
      return;
    }
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    try {
      const response = await fetch('https://formspree.io/f/your-form-id', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email })
      });
      
      if (response.ok) {
        alert('Thank you for subscribing!');
        emailInput.value = '';
      } else {
        alert('Something went wrong. Please try again later.');
      }
    } catch (error) {
      alert('Network error. Please check your connection.');
    } finally {
      submitButton.textContent = originalButtonText;
      submitButton.disabled = false;
    }
  });
}

const sliderWrapper = document.getElementById('sliderWrapper');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slides = document.querySelectorAll('.testimonials__slide');
let currentIndex = 0;

function updateSlider() {
  if (sliderWrapper) {
    sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
  }
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) {
      currentIndex++;
      updateSlider();
    }
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });
}

document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  
  if (!hamburger || !nav) return;
  
  const overlay = document.createElement('div');
  overlay.classList.add('overlay');
  document.body.appendChild(overlay);
  
  function toggleMenu() {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
  }
  
  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const href = this.getAttribute('href');
    
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    const overlay = document.querySelector('.overlay');
    
    if (hamburger && hamburger.classList.contains('active')) {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    
    history.pushState(null, null, ' ');
    
    if (href === '#') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }
    
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});