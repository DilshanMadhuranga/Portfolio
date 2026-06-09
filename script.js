document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     THEME TOGGLE
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Retrieve theme preference or fall back to system preference
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  // Set initial theme
  setTheme(getPreferredTheme());

  // Listen to toggle clicks
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    
    // Quick success toast for theme change
    showToast(`Switched to ${newTheme} mode`, 'success');
  });

  /* ==========================================================================
     MOBILE DRAWER NAVIGATION
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = () => {
    mobileMenuBtn.classList.toggle('active');
    mobileDrawer.classList.toggle('open');
    // Toggle scroll locking on body
    document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
  };

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  mobileDrawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  /* ==========================================================================
     TYPING ANIMATION (HERO)
     ========================================================================== */
  const typingTextEl = document.getElementById('typing-text');
  const roles = [
    'IT Undergraduate.',
    'Full-Stack Developer.',
    'AI/ML Enthusiast.'
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;
  let erasingDelay = 50;
  let newRoleDelay = 2000; // Pause between terms

  const type = () => {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingTextEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = erasingDelay;
    } else {
      typingTextEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingDelay = newRoleDelay;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingDelay = 500;
    }

    setTimeout(type, typingDelay);
  };

  // Initiate typing animation if element exists
  if (typingTextEl) {
    setTimeout(type, 1000);
  }

  /* ==========================================================================
     SCROLL LINK ACTIVE STATE & SCROLL FADE-IN ANIMATION
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Dynamically add fade-in classes for scroll-linked animations
  sections.forEach((section, idx) => {
    if (idx > 0) { // Don't apply to hero since it animates on page load
      section.classList.add('fade-in-section');
    }
  });

  // Highlight nav item corresponding to section currently on screen
  const highlightNavLink = () => {
    let scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      
      if (scrollPos >= top && scrollPos < top + height) {
        // Desktop
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
        
        // Mobile
        mobNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  // Intersection Observer for scroll animations
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, {
    threshold: 0.15 // Trigger when 15% of section is visible
  });

  const animatedSections = document.querySelectorAll('.fade-in-section');
  animatedSections.forEach(section => {
    sectionObserver.observe(section);
  });

  window.addEventListener('scroll', () => {
    highlightNavLink();
    
    // Back to top button visibility check
    const backToTopBtn = document.getElementById('back-to-top');
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // Back to top click behavior
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ==========================================================================
     PROJECT GALLERY FILTERING
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Remove active from other buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to current button
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        // Toggle project card display with scaling animations
        card.style.transform = 'scale(0.95)';
        card.style.opacity = '0';
        
        setTimeout(() => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.classList.remove('hide');
            setTimeout(() => {
              card.style.transform = 'scale(1)';
              card.style.opacity = '1';
            }, 50);
          } else {
            card.classList.add('hide');
          }
        }, 200);
      });
    });
  });

  /* ==========================================================================
     CONTACT FORM HANDLING & VALIDATION
     ========================================================================== */
  const contactForm = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('form-submit-btn');

  // Input elements
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

  const validateInput = (input, errorEl, errorMessage) => {
    let isValid = true;
    
    if (input.type === 'email') {
      isValid = emailRegex.test(input.value.trim());
    } else {
      isValid = input.value.trim() !== '';
    }

    if (!isValid) {
      input.parentElement.classList.add('invalid');
      errorEl.textContent = errorMessage;
    } else {
      input.parentElement.classList.remove('invalid');
    }

    return isValid;
  };

  // Real-time error removal
  [nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
      input.parentElement.classList.remove('invalid');
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Verify all fields
    const isNameValid = validateInput(nameInput, document.getElementById('name-error'), 'Please enter your name');
    const isEmailValid = validateInput(emailInput, document.getElementById('email-error'), 'Please enter a valid email address');
    const isMsgValid = validateInput(messageInput, document.getElementById('message-error'), 'Please enter a message');

    if (isNameValid && isEmailValid && isMsgValid) {
      // Set submit button loading state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      // Simulate API call delay
      setTimeout(() => {
        // Success actions
        showToast('Message sent successfully! I will get back to you shortly.', 'success');
        contactForm.reset();
        
        // Reset submit button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }, 1500);
    } else {
      showToast('Validation failed. Please correct form errors and try again.', 'error');
    }
  });

  /* ==========================================================================
     TOAST NOTIFICATION SYSTEM
     ========================================================================== */
  const toastContainer = document.getElementById('toast-container');

  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    
    toast.innerHTML = `
      <i class="fa-solid ${iconClass}"></i>
      <span class="toast-message">${message}</span>
      <i class="fa-solid fa-xmark toast-close"></i>
    `;
    
    toastContainer.appendChild(toast);

    // Click to dismiss early
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      dismissToast(toast);
    });

    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      if (toast.parentNode) {
        dismissToast(toast);
      }
    }, 4000);
  };

  const dismissToast = (toast) => {
    toast.classList.add('toast-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  };

});
