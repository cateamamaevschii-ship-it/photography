document.addEventListener('DOMContentLoaded', () => {
  // 1. Smooth scroll for navigation and buttons
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 20,
          behavior: 'smooth'
        });
      }
    });
  });

  // 2. Scroll Animation Observer (Fade In / Scroll Reveal)
  const animElements = document.querySelectorAll(
    '.hero-info, .hero-image-wrapper, .portfolio-item, .about-content, .about-footer-title, .services-content, .services-lens-wrapper, .contact-form-container'
  );
  
  // Style animElements initially
  animElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        target.style.opacity = '1';
        target.style.transform = 'translateY(0)';
        observer.unobserve(target); // Animation runs once
      }
    });
  }, observerOptions);

  animElements.forEach(el => {
    animationObserver.observe(el);
  });

  // 3. Form validation and feedback handling
  const form = document.getElementById('photoshoot-form');
  const feedbackEl = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-button');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic fields check
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();

      if (!name || !email || !phone) {
        showFeedback('Please fill out all fields.', 'error');
        return;
      }

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFeedback('Please enter a valid email address.', 'error');
        return;
      }

      // Visual state transition for submit
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'SENDING...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';

      // Simulate network request
      setTimeout(() => {
        submitBtn.textContent = 'SUCCESS';
        submitBtn.style.backgroundColor = '#2e7d32'; // Green on success
        submitBtn.style.color = '#ffffff';
        submitBtn.style.opacity = '1';
        
        showFeedback('Thank you! Your application has been successfully submitted.', 'success');
        form.reset();

        // Revert button styling after 3 seconds
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.backgroundColor = '';
          submitBtn.style.color = '';
        }, 3000);

      }, 1500);
    });
  }

  function showFeedback(message, type) {
    feedbackEl.textContent = message;
    feedbackEl.className = 'form-feedback ' + type;
    
    // Auto-hide feedback after 5 seconds
    setTimeout(() => {
      feedbackEl.textContent = '';
      feedbackEl.className = 'form-feedback';
    }, 5000);
  }
});
