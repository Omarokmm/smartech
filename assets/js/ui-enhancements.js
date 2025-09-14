/**
 * SmartTech Professional UI/UX Enhancements JavaScript
 * Smooth Animations and Modern Interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  
  // Initialize all enhancements
  initScrollAnimations();
  initSmoothScrolling();
  initCardAnimations();
  initButtonEffects();
  initFormEnhancements();
  initLoadingStates();
  initParallaxEffects();
  initCounterAnimations();
  initTestimonialSlider();
  initPortfolioFilter();
  
  console.log('SmartTech UI/UX Enhancements loaded successfully');
  
  // Scroll Reveal Animations
  function initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          
          // Add staggered animation for multiple elements
          const siblings = entry.target.parentElement.querySelectorAll('.scroll-reveal');
          siblings.forEach((sibling, index) => {
            if (sibling === entry.target) {
              setTimeout(() => {
                sibling.style.animationDelay = `${index * 0.1}s`;
              }, 100);
            }
          });
        }
      });
    }, observerOptions);
    
    // Observe all scroll reveal elements
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    scrollElements.forEach(el => {
      el.classList.add('scroll-reveal');
      observer.observe(el);
    });
    
    // Add scroll reveal class to common elements
    const commonElements = document.querySelectorAll('.service-card, .portfolio-item, .team-card, .testimonial-card, .card');
    commonElements.forEach(el => {
      if (!el.classList.contains('scroll-reveal')) {
        el.classList.add('scroll-reveal');
        observer.observe(el);
      }
    });
  }
  
  // Smooth Scrolling for Anchor Links
  function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          const targetPosition = target.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }
  
  // Enhanced Card Animations
  function initCardAnimations() {
    const cards = document.querySelectorAll('.card, .service-card, .portfolio-item, .team-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = '0 20px 40px rgba(34, 197, 94, 0.3)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 10px 20px rgba(34, 197, 94, 0.1)';
      });
    });
  }
  
  // Enhanced Button Effects
  function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
      button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.05)';
      });
      
      button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
      
      button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  }
  
  // Form Enhancements
  function initFormEnhancements() {
    const formControls = document.querySelectorAll('.form-control');
    
    formControls.forEach(control => {
      control.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
        this.style.transform = 'scale(1.02)';
      });
      
      control.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
        this.style.transform = 'scale(1)';
      });
      
      // Floating label effect
      control.addEventListener('input', function() {
        if (this.value) {
          this.classList.add('has-value');
        } else {
          this.classList.remove('has-value');
        }
      });
    });
  }
  
  // Loading States
  function initLoadingStates() {
    const loadingElements = document.querySelectorAll('[data-loading]');
    
    loadingElements.forEach(element => {
      element.classList.add('loading');
      
      // Simulate loading completion
      setTimeout(() => {
        element.classList.remove('loading');
        element.classList.add('loaded');
      }, 2000);
    });
  }
  
  // Parallax Effects
  function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.parallax || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    });
  }
  
  // Counter Animations
  function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.counter);
          const duration = 2000;
          const increment = target / (duration / 16);
          let current = 0;
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
          }, 16);
          
          counterObserver.unobserve(counter);
        }
      });
    });
    
    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }
  
  // Testimonial Slider
  function initTestimonialSlider() {
    const testimonialContainer = document.querySelector('.testimonials-slider');
    if (!testimonialContainer) return;
    
    const testimonials = testimonialContainer.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    
    function showTestimonial(index) {
      testimonials.forEach((testimonial, i) => {
        testimonial.style.display = i === index ? 'block' : 'none';
        testimonial.style.opacity = i === index ? '1' : '0';
        testimonial.style.transform = i === index ? 'translateY(0)' : 'translateY(20px)';
      });
    }
    
    function nextTestimonial() {
      currentIndex = (currentIndex + 1) % testimonials.length;
      showTestimonial(currentIndex);
    }
    
    // Auto-rotate testimonials
    setInterval(nextTestimonial, 5000);
    showTestimonial(0);
  }
  
  // Portfolio Filter
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.portfolio-filter button');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        const filter = this.dataset.filter;
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        // Filter portfolio items
        portfolioItems.forEach(item => {
          if (filter === 'all' || item.classList.contains(filter)) {
            item.style.display = 'block';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 100);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }
  
  // Add CSS for ripple effect
  const style = document.createElement('style');
  style.textContent = `
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    }
    
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    .focused .form-control {
      border-color: #22c55e;
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
    }
    
    .has-value + .form-label {
      transform: translateY(-20px) scale(0.8);
      color: #22c55e;
    }
    
    .loaded {
      animation: fadeInUp 0.6s ease forwards;
    }
    
    .portfolio-filter button.active {
      background: #22c55e;
      color: white;
    }
    
    .testimonial-card {
      transition: all 0.3s ease;
    }
  `;
  document.head.appendChild(style);
  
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
  
  // Add keyboard navigation support
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-navigation');
    }
  });
  
  document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
  });
  
  // Add focus styles for keyboard navigation
  const focusStyle = document.createElement('style');
  focusStyle.textContent = `
    .keyboard-navigation *:focus {
      outline: 2px solid #22c55e;
      outline-offset: 2px;
    }
  `;
  document.head.appendChild(focusStyle);
});
