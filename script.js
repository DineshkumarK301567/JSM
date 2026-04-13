// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Preloader
  const preloader = document.querySelector('.preloader');
  
  window.addEventListener('load', function() {
    setTimeout(function() {
      preloader.classList.add('hide');
    }, 1000);
  });

  // Mobile Menu Toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  
  if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener('click', function() {
      mobileMenuToggle.classList.toggle('active');
      mobileNav.classList.toggle('active');
      
      // Toggle menu icon animation
      const bars = mobileMenuToggle.querySelectorAll('.bar');
      if (mobileNav.classList.contains('active')) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
      } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
      }
    });
  }

  // Mobile Nav Links
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileNav.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
      
      // Reset menu icon
      const bars = mobileMenuToggle.querySelectorAll('.bar');
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    });
  });

  // Header Scroll Effect
  const header = document.querySelector('.header');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Active Navigation Link
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', function() {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Hero Slider
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.querySelector('.hero-control.prev');
  const nextBtn = document.querySelector('.hero-control.next');
  let currentSlide = 0;
  
  function showSlide(index) {
    heroSlides.forEach(slide => slide.classList.remove('active'));
    heroDots.forEach(dot => dot.classList.remove('active'));
    
    heroSlides[index].classList.add('active');
    heroDots[index].classList.add('active');
  }
  
  function nextSlide() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    showSlide(currentSlide);
  }
  
  function prevSlide() {
    currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
    showSlide(currentSlide);
  }
  
  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
  }
  
  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });
  
  // Auto slide change
  let slideInterval = setInterval(nextSlide, 5000);
  
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', () => {
      clearInterval(slideInterval);
    });
    
    heroSection.addEventListener('mouseleave', () => {
      slideInterval = setInterval(nextSlide, 5000);
    });
  }

  // Project Filters
  const projectFilters = document.querySelectorAll('.project-filter');
  const projectCards = document.querySelectorAll('.project-card');
  
  projectFilters.forEach(filter => {
    filter.addEventListener('click', function() {
      // Remove active class from all filters
      projectFilters.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked filter
      this.classList.add('active');
      
      const filterValue = this.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Testimonial Slider
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');
  let currentTestimonial = 0;
  
  function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    testimonialDots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[index].classList.add('active');
    testimonialDots[index].classList.add('active');
  }
  
  testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentTestimonial = index;
      showTestimonial(currentTestimonial);
    });
  });
  
  // Auto testimonial change
  let testimonialInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
  }, 5000);
  
  const testimonialSection = document.querySelector('.testimonials-section');
  if (testimonialSection) {
    testimonialSection.addEventListener('mouseenter', () => {
      clearInterval(testimonialInterval);
    });
    
    testimonialSection.addEventListener('mouseleave', () => {
      testimonialInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
      }, 5000);
    });
  }

  // Partners Logo Carousel
  const partnersCarousel = document.getElementById('partnersCarousel');
  
  if (partnersCarousel) {
    // Clone the slides to create a seamless loop
    const slides = partnersCarousel.querySelectorAll('.logo-slide');
    slides.forEach(slide => {
      const clone = slide.cloneNode(true);
      partnersCarousel.appendChild(clone);
    });
    
    // Add pause/resume functionality on hover
    partnersCarousel.addEventListener('mouseenter', function() {
      this.style.animationPlayState = 'paused';
    });
    
    partnersCarousel.addEventListener('mouseleave', function() {
      this.style.animationPlayState = 'running';
    });
    
    // Add pause/resume functionality on click
    partnersCarousel.addEventListener('click', function() {
      if (this.style.animationPlayState === 'paused') {
        this.style.animationPlayState = 'running';
      } else {
        this.style.animationPlayState = 'paused';
      }
    });
  }

  // Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simple form validation
      let isValid = true;
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const service = document.getElementById('service');
      const message = document.getElementById('message');
      
      if (name.value.trim() === '') {
        isValid = false;
        name.style.borderColor = 'red';
      } else {
        name.style.borderColor = '';
      }
      
      if (email.value.trim() === '' || !isValidEmail(email.value)) {
        isValid = false;
        email.style.borderColor = 'red';
      } else {
        email.style.borderColor = '';
      }
      
      if (phone.value.trim() === '') {
        isValid = false;
        phone.style.borderColor = 'red';
      } else {
        phone.style.borderColor = '';
      }
      
      if (message.value.trim() === '') {
        isValid = false;
        message.style.borderColor = 'red';
      } else {
        message.style.borderColor = '';
      }
      
      if (isValid) {
        // Format the message for WhatsApp
        const whatsappMessage = `Name: ${name.value}%0AEmail: ${email.value}%0APhone: ${phone.value}%0AService: ${service.value}%0AMessage: ${message.value}`;
        
        // WhatsApp phone number
        const whatsappNumber = '918939184183';
        
        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappURL, '_blank');
        
        // Reset the form
        contactForm.reset();
        
        // Show success message
        alert('Your message has been sent to WhatsApp!');
      }
    });
  }
  
  function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  // Back to Top Button
  const backToTopBtn = document.getElementById('backToTop');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('active');
    } else {
      backToTopBtn.classList.remove('active');
    }
  });
  
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Animate on Scroll (Simple Implementation)
  const animateElements = document.querySelectorAll('.animate');
  
  function checkIfInView() {
    const windowHeight = window.innerHeight;
    const windowTopPosition = window.scrollY;
    const windowBottomPosition = windowTopPosition + windowHeight;
    
    animateElements.forEach(element => {
      const elementHeight = element.offsetHeight;
      const elementTopPosition = element.offsetTop;
      const elementBottomPosition = elementTopPosition + elementHeight;
      
      if ((elementBottomPosition >= windowTopPosition) && (elementTopPosition <= windowBottomPosition)) {
        element.classList.add('animated');
      }
    });
  }
  
  window.addEventListener('scroll', checkIfInView);
  window.addEventListener('resize', checkIfInView);
  window.addEventListener('load', checkIfInView);
  
  // Initialize
  checkIfInView();
});