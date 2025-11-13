// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Add theme transition animation
  themeToggle.style.transform = 'scale(0.9)';
  setTimeout(() => {
    themeToggle.style.transform = 'scale(1)';
  }, 150);
});

// Smooth Scrolling Navigation
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

// Update active navigation link
const updateActiveNav = () => {
  const scrollPos = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
};

// Smooth scroll to sections
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Scroll event listener for active navigation
window.addEventListener('scroll', updateActiveNav);



// Carousel functionality with navigation arrows
function initializeCarousels() {
  const carousels = [
    { id: 'projectsCarousel', prev: 'projectsPrev', next: 'projectsNext' },
    { id: 'achievementsCarousel', prev: 'achievementsPrev', next: 'achievementsNext' },
    { id: 'certificatesCarousel', prev: 'certificatesPrev', next: 'certificatesNext' }
  ];

  carousels.forEach(carousel => {
    const track = document.getElementById(carousel.id);
    const prevBtn = document.getElementById(carousel.prev);
    const nextBtn = document.getElementById(carousel.next);
    
    console.log(`Initializing carousel: ${carousel.id}`, { track, prevBtn, nextBtn });
    
    if (track && prevBtn && nextBtn) {
      let isScrolling = false;
      let scrollInterval;
      let currentIndex = 0;
      
      // Get all cards in the carousel
      const cards = track.querySelectorAll('.project-card, .achievement-card, .certificate-card');
      const totalCards = cards.length;
      
      if (totalCards === 0) return;
      
      // Clone first and last cards for infinite scrolling
      const firstCard = cards[0].cloneNode(true);
      const lastCard = cards[totalCards - 1].cloneNode(true);
      
      // Add cloned cards to the track
      track.appendChild(firstCard);
      track.insertBefore(lastCard, cards[0]);
      
      // Update cards array to include cloned cards
      const allCards = track.querySelectorAll('.project-card, .achievement-card, .certificate-card');
      
      // Function to scroll to a specific card
      function scrollToCard(index, smooth = true) {
        const cardWidth = allCards[0].offsetWidth;
        const gap = 20;
        const scrollPosition = index * (cardWidth + gap);
        
        if (smooth) {
          track.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
          });
        } else {
          track.scrollLeft = scrollPosition;
        }
      }
      
      // Function to handle infinite scrolling
      function handleInfiniteScroll() {
        const cardWidth = allCards[0].offsetWidth;
        const gap = 20;
        const scrollPosition = track.scrollLeft;
        const maxScroll = track.scrollWidth - track.clientWidth;
        
        // If we're at the cloned last card (end), jump to the real last card
        if (scrollPosition >= maxScroll - 10) {
          setTimeout(() => {
            track.scrollLeft = cardWidth + gap;
            currentIndex = 1;
          }, 300);
        }
        
        // If we're at the cloned first card (beginning), jump to the real first card
        if (scrollPosition <= 10) {
          setTimeout(() => {
            track.scrollLeft = (totalCards) * (cardWidth + gap);
            currentIndex = totalCards;
          }, 300);
        }
      }
      
      // Auto-scroll functionality
      function startAutoScroll() {
        scrollInterval = setInterval(() => {
          if (!isScrolling) {
            currentIndex++;
            if (currentIndex >= totalCards + 1) {
              currentIndex = 1;
            }
            scrollToCard(currentIndex);
          }
        }, 3000);
      }
      
      function stopAutoScroll() {
        clearInterval(scrollInterval);
      }
      
      // Manual navigation
      prevBtn.addEventListener('click', () => {
        console.log(`Previous button clicked for ${carousel.id}`);
        currentIndex--;
        if (currentIndex < 0) {
          currentIndex = totalCards;
        }
        scrollToCard(currentIndex);
        stopAutoScroll();
        setTimeout(startAutoScroll, 5000);
      });
      
      nextBtn.addEventListener('click', () => {
        console.log(`Next button clicked for ${carousel.id}`);
        currentIndex++;
        if (currentIndex >= totalCards + 1) {
          currentIndex = 1;
        }
        scrollToCard(currentIndex);
        stopAutoScroll();
        setTimeout(startAutoScroll, 5000);
      });
      
      // Listen for scroll events to handle infinite scrolling
      track.addEventListener('scroll', handleInfiniteScroll);
      
      // Pause auto-scroll on hover
      track.addEventListener('mouseenter', () => {
        isScrolling = true;
        stopAutoScroll();
      });
      
      track.addEventListener('mouseleave', () => {
        isScrolling = false;
        startAutoScroll();
      });
      
      // Touch support for mobile
      let startX = 0;
      let scrollLeft = 0;
      
      track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
        stopAutoScroll();
      });
      
      track.addEventListener('touchmove', (e) => {
        if (!startX) return;
        const x = e.touches[0].pageX - track.offsetLeft;
        const walk = (x - startX) * 2;
        track.scrollLeft = scrollLeft - walk;
      });
      
      track.addEventListener('touchend', () => {
        startX = 0;
        setTimeout(startAutoScroll, 2000);
      });
      
      // Initialize position to show the first real card
      setTimeout(() => {
        scrollToCard(1, false);
        currentIndex = 1;
        startAutoScroll();
      }, 100);
      
      console.log(`Carousel ${carousel.id} initialized successfully with ${totalCards} cards`);
    } else {
      console.error(`Failed to initialize carousel ${carousel.id}:`, { track, prevBtn, nextBtn });
    }
  });
}

// Initialize carousels when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing carousels...');
  // Small delay to ensure all elements are rendered
  setTimeout(() => {
    initializeCarousels();
  }, 100);
});

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Special animations for specific sections
      if (entry.target.id === 'skills') {
        animateSkillBars();
      }
      
      if (entry.target.classList.contains('project-card')) {
        entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
      }
      
      if (entry.target.classList.contains('achievement-card')) {
        entry.target.style.animationDelay = `${Math.random() * 0.3}s`;
      }
    }
  });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('.section, .project-card, .achievement-card, .skill-category').forEach(el => {
  observer.observe(el);
});

// Animate Skill Progress Bars
const animateSkillBars = () => {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  skillBars.forEach((bar, index) => {
    setTimeout(() => {
      const width = bar.getAttribute('data-width');
      bar.style.width = width + '%';
    }, index * 100);
  });
};

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
      // Show success message
      formMessage.textContent = `Thank you ${name}! Your message has been sent successfully.`;
      formMessage.style.color = 'var(--accent-primary)';
      
      // Reset form
      this.reset();
      
      // Reset button
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      
      // Clear message after 5 seconds
      setTimeout(() => {
        formMessage.textContent = '';
      }, 5000);
    }, 2000);
  });
}

// Parallax Effect for Background Shapes
const backgroundShapes = document.querySelectorAll('.shape');

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  
  backgroundShapes.forEach((shape, index) => {
    const speed = 0.5 + (index * 0.1);
    shape.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Typing Animation for Home Title
const typeWriter = (element, text, speed = 100) => {
  let i = 0;
  element.innerHTML = '';
  
  const type = () => {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  };
  
  type();
};

// Initialize typing animation when page loads
window.addEventListener('load', () => {
  const titleName = document.querySelector('.title-name');
  if (titleName) {
    const originalText = titleName.textContent;
    typeWriter(titleName, originalText, 150);
  }
  
  // Ensure carousels are initialized after everything is loaded
  console.log('Window loaded, ensuring carousels are initialized...');
  setTimeout(() => {
    initializeCarousels();
  }, 200);
});

// Counter Animation for Stats
const animateCounters = () => {
  const counters = document.querySelectorAll('.stat-number');
  
  counters.forEach(counter => {
    const target = parseInt(counter.textContent);
    const increment = target / 50;
    let current = 0;
    
    const updateCounter = () => {
      if (current < target) {
        current += increment;
        counter.textContent = Math.ceil(current);
        setTimeout(updateCounter, 30);
      } else {
        counter.textContent = target;
      }
    };
    
    updateCounter();
  });
};

// Trigger counter animation when home section is visible
const homeSection = document.querySelector('#home');
if (homeSection) {
  const homeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(animateCounters, 1000);
        homeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  homeObserver.observe(homeSection);
}

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinksContainer = document.querySelector('.nav-links');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuBtn.classList.remove('active');
    navLinksContainer.classList.remove('active');
  });
});

// Hover Effects for Cards
const addHoverEffects = () => {
  const cards = document.querySelectorAll('.project-card, .achievement-card, .skill-category, .education-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
};

// Initialize hover effects
addHoverEffects();

// Scroll to Top Button
const createScrollToTopButton = () => {
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollBtn.className = 'scroll-to-top';
  scrollBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--gradient-accent);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 4px 15px var(--shadow-medium);
    transition: all 0.3s ease;
    z-index: 1000;
  `;
  
  document.body.appendChild(scrollBtn);
  
  // Show/hide scroll button
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollBtn.style.display = 'flex';
    } else {
      scrollBtn.style.display = 'none';
    }
  });
  
  // Scroll to top functionality
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  // Hover effect
  scrollBtn.addEventListener('mouseenter', () => {
    scrollBtn.style.transform = 'scale(1.1)';
  });
  
  scrollBtn.addEventListener('mouseleave', () => {
    scrollBtn.style.transform = 'scale(1)';
  });
};

// Initialize scroll to top button
createScrollToTopButton();

// Add CSS for mobile menu
const addMobileMenuStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 768px) {
      .nav-links {
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        background: var(--bg-primary);
        flex-direction: column;
        padding: 2rem;
        transform: translateY(-100%);
        opacity: 0;
        transition: all 0.3s ease;
        border-bottom: 1px solid var(--border-color);
      }
      
      .nav-links.active {
        transform: translateY(0);
        opacity: 1;
      }
      
      .mobile-menu-btn.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
      }
      
      .mobile-menu-btn.active span:nth-child(2) {
        opacity: 0;
      }
      
      .mobile-menu-btn.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
      }
    }
  `;
  document.head.appendChild(style);
};

// Initialize mobile menu styles
addMobileMenuStyles();

// Page Load Animation
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// Add loading animation for images (if any)
const preloadImages = () => {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', () => {
      img.style.opacity = '1';
    });
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
  });
};

// Initialize image preloading
preloadImages();

 