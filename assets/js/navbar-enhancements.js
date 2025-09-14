/**
 * SmartTech Professional Navbar Enhancements JavaScript
 * Smooth animations and modern interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  
  // Navbar scroll effect
  const header = document.getElementById('header');
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Mobile menu toggle enhancement
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navmenu = document.getElementById('navmenu');
  
  if (mobileNavToggle && navmenu) {
    mobileNavToggle.addEventListener('click', function(e) {
      e.preventDefault();
      navmenu.classList.toggle('mobile-menu-active');
      mobileNavToggle.classList.toggle('bi-list');
      mobileNavToggle.classList.toggle('bi-x');
    });
  }
  
  // Dropdown menu enhancements
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(dropdown => {
    const dropdownToggle = dropdown.querySelector('a');
    const dropdownMenu = dropdown.querySelector('ul');
    
    if (dropdownToggle && dropdownMenu) {
      dropdown.addEventListener('mouseenter', function() {
        dropdownMenu.style.opacity = '1';
        dropdownMenu.style.visibility = 'visible';
        dropdownMenu.style.transform = 'translateY(0)';
      });
      
      dropdown.addEventListener('mouseleave', function() {
        dropdownMenu.style.opacity = '0';
        dropdownMenu.style.visibility = 'hidden';
        dropdownMenu.style.transform = 'translateY(-10px)';
      });
    }
  });
  
  // Megamenu enhancements
  const megamenus = document.querySelectorAll('.megamenu-2');
  megamenus.forEach(megamenu => {
    const megamenuToggle = megamenu.querySelector('a');
    const megamenuContent = megamenu.querySelector('.desktop-megamenu');
    
    if (megamenuToggle && megamenuContent) {
      megamenu.addEventListener('mouseenter', function() {
        megamenuContent.style.opacity = '1';
        megamenuContent.style.visibility = 'visible';
        megamenuContent.style.transform = 'translateY(0)';
      });
      
      megamenu.addEventListener('mouseleave', function() {
        megamenuContent.style.opacity = '0';
        megamenuContent.style.visibility = 'hidden';
        megamenuContent.style.transform = 'translateY(-10px)';
      });
    }
  });
  
  // Active page highlighting
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navmenu ul li a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  
  // Language toggle functionality
  const languageToggle = document.querySelector('.language-toggle button');
  if (languageToggle) {
    languageToggle.addEventListener('click', function() {
      // Add language toggle functionality here
      console.log('Language toggle clicked');
    });
  }
  
  // Social links hover effects
  const socialLinks = document.querySelectorAll('.social-links a');
  socialLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px) scale(1.1)';
    });
    
    link.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Page transition effects
  const pageLinks = document.querySelectorAll('a[href$=".html"]');
  pageLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // Only apply transition for internal links
      if (this.hostname === window.location.hostname) {
        e.preventDefault();
        const href = this.getAttribute('href');
        
        // Create loading overlay
        const loadingOverlay = document.createElement('div');
        loadingOverlay.className = 'page-transition active';
        loadingOverlay.innerHTML = '<div class="loader"></div>';
        document.body.appendChild(loadingOverlay);
        
        // Navigate after short delay
        setTimeout(() => {
          window.location.href = href;
        }, 300);
      }
    });
  });
  
  // Contact info click effects
  const contactInfo = document.querySelectorAll('.contact-info a');
  contactInfo.forEach(link => {
    link.addEventListener('click', function(e) {
      // Add ripple effect
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(0, 212, 255, 0.3)';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'ripple 0.6s linear';
      ripple.style.left = '50%';
      ripple.style.top = '50%';
      ripple.style.width = '20px';
      ripple.style.height = '20px';
      ripple.style.marginLeft = '-10px';
      ripple.style.marginTop = '-10px';
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
  
  // Add CSS for ripple animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    .mobile-menu-active {
      display: block !important;
    }
    
    @media (max-width: 768px) {
      .navmenu {
        position: fixed;
        top: 100%;
        left: 0;
        width: 100%;
        background: rgba(10, 14, 39, 0.98);
        backdrop-filter: blur(20px);
        padding: 20px;
        transform: translateY(-100%);
        transition: transform 0.3s ease;
      }
      
      .navmenu.mobile-menu-active {
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
  
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe elements for scroll animations
  const animatedElements = document.querySelectorAll('.service-card, .feature-item, .portfolio-item');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
  
  // Performance optimization: Throttle scroll events
  let ticking = false;
  function updateScrollEffects() {
    // Scroll effects code here
    ticking = false;
  }
  
  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  });
  
  // Keyboard navigation support
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      // Close any open dropdowns or mobile menu
      const activeDropdowns = document.querySelectorAll('.dropdown:hover');
      activeDropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector('ul');
        if (menu) {
          menu.style.opacity = '0';
          menu.style.visibility = 'hidden';
          menu.style.transform = 'translateY(-10px)';
        }
      });
      
      if (navmenu.classList.contains('mobile-menu-active')) {
        navmenu.classList.remove('mobile-menu-active');
        mobileNavToggle.classList.add('bi-list');
        mobileNavToggle.classList.remove('bi-x');
      }
    }
  });
  
  // Accessibility: Focus management
  const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  
  function trapFocus(element) {
    const focusableContent = element.querySelectorAll(focusableElements);
    const firstFocusableElement = focusableContent[0];
    const lastFocusableElement = focusableContent[focusableContent.length - 1];
    
    element.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus();
            e.preventDefault();
          }
        }
      }
    });
  }
  
  // Apply focus trap to dropdowns
  dropdowns.forEach(dropdown => {
    const menu = dropdown.querySelector('ul');
    if (menu) {
      trapFocus(menu);
    }
  });
  
  console.log('SmartTech Navbar Enhancements loaded successfully');
});
