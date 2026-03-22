// DOM Content Loaded with optimized loading
document.addEventListener('DOMContentLoaded', function() {
    // Use requestAnimationFrame for smoother animations
    requestAnimationFrame(function() {
        initNavbar();
        initPortfolioFilter();
        initBackToTop();
        initContactForm();
        initAnimations();
    });
});

// Navigation functionality with throttled scroll
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    // Cache DOM elements
    const navLinksElements = document.querySelectorAll('.nav-links a');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    navLinksElements.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Throttle scroll event for better performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = window.requestAnimationFrame(function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    });
}

// Portfolio filtering with optimized DOM operations
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Batch DOM operations
            requestAnimationFrame(() => {
                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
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
    });
}

// Back to top button with throttled scroll
function initBackToTop() {
    const backToTopButton = document.querySelector('.back-to-top');
    
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = window.requestAnimationFrame(function() {
            if (window.scrollY > 500) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Web3Forms Contact Form Submission with optimized validation
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Cache form elements
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const loadingSpinner = submitBtn.querySelector('.loading-spinner');
        
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Reset error messages
            clearErrorMessages();
            
            // Validate form
            if (!validateForm()) {
                return;
            }
            
            // Show loading state
            btnText.style.display = 'none';
            loadingSpinner.style.display = 'flex';
            submitBtn.disabled = true;
            
            try {
                // Get form data
                const formData = new FormData(this);
                
                // Send to Web3Forms with timeout
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000);
                
                const response = await fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    },
                    signal: controller.signal
                });
                
                clearTimeout(timeoutId);
                const result = await response.json();
                
                if (result.success) {
                    // Show success message
                    showSuccessMessage();
                    // Reset form
                    contactForm.reset();
                } else {
                    // Show error message
                    showErrorMessage();
                }
            } catch (error) {
                // Show error message
                showErrorMessage();
            } finally {
                // Reset button state
                btnText.style.display = 'block';
                loadingSpinner.style.display = 'none';
                submitBtn.disabled = false;
            }
        });
        
        // Add optimized real-time validation
        addRealTimeValidation();
    }
}

// Form validation with cached elements
function validateForm() {
    let isValid = true;
    const form = document.getElementById('contactForm');
    
    // Cache form fields
    const nameField = form.querySelector('input[name="name"]');
    const emailField = form.querySelector('input[name="email"]');
    const subjectField = form.querySelector('input[name="subject_custom"]');
    const messageField = form.querySelector('textarea[name="message"]');
    
    // Name validation
    const name = nameField.value.trim();
    if (name.length < 2) {
        showError('nameError', 'Please enter a valid name (at least 2 characters)');
        isValid = false;
    }
    
    // Email validation
    const email = emailField.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Subject validation
    const subject = subjectField.value.trim();
    if (subject.length < 3) {
        showError('subjectError', 'Please enter a subject (at least 3 characters)');
        isValid = false;
    }
    
    // Message validation
    const message = messageField.value.trim();
    if (message.length < 10) {
        showError('messageError', 'Please enter a message (at least 10 characters)');
        isValid = false;
    }
    
    return isValid;
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Clear all error messages
function clearErrorMessages() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.style.display = 'none';
        element.textContent = '';
    });
    
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    if (successMessage) successMessage.style.display = 'none';
    if (errorMessage) errorMessage.style.display = 'none';
}

// Show success message
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.style.display = 'block';
        // Use smooth scroll with fallback
        successMessage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }
}

// Show error message
function showErrorMessage() {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.style.display = 'block';
        errorMessage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }
}

// Add real-time validation with debouncing
function addRealTimeValidation() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        let timeout;
        
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // Debounce validation
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                const errorId = this.name + 'Error';
                const errorElement = document.getElementById(errorId);
                if (errorElement) {
                    errorElement.style.display = 'none';
                }
            }, 300);
        });
    });
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    const errorId = field.name + 'Error';
    
    if (field.hasAttribute('required') && !value) {
        showError(errorId, 'This field is required');
        return false;
    }
    
    switch (field.name) {
        case 'name':
            if (value.length < 2) {
                showError(errorId, 'Name must be at least 2 characters');
                return false;
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showError(errorId, 'Please enter a valid email address');
                return false;
            }
            break;
            
        case 'subject_custom':
            if (value.length < 3) {
                showError(errorId, 'Subject must be at least 3 characters');
                return false;
            }
            break;
            
        case 'message':
            if (value.length < 10) {
                showError(errorId, 'Message must be at least 10 characters');
                return false;
            }
            break;
    }
    
    return true;
}

// Initialize animations on scroll with IntersectionObserver
function initAnimations() {
    // Use IntersectionObserver for better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    document.querySelectorAll('.service-card, .portfolio-item, .skill-level').forEach(el => {
        observer.observe(el);
    });
    
    // Animate skill bars when they come into view
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillLevel = entry.target;
                const width = skillLevel.style.width;
                skillLevel.style.width = '0';
                
                setTimeout(() => {
                    skillLevel.style.width = width;
                }, 300);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.skill-level').forEach(skill => {
        skillObserver.observe(skill);
    });
    
    // Add focus effects to form inputs
    enhanceFormInputs();
}

// Add some interactive animations for service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.service-icon');
        icon.style.transform = 'rotateY(180deg)';
        
        setTimeout(() => {
            icon.style.transform = 'rotateY(360deg)';
        }, 300);
    });
});

// Add focus effects to form inputs
function enhanceFormInputs() {
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
}
// Navigation functionality with throttled scroll
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;
    
    // Cache DOM elements
    const navLinksElements = document.querySelectorAll('.nav-links a');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
        body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking a link
    navLinksElements.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside on mobile
    document.addEventListener('click', function(event) {
        const isMobile = window.innerWidth <= 768;
        if (isMobile && navLinks.classList.contains('active')) {
            if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                body.style.overflow = '';
            }
        }
    });
    
    // Throttle scroll event for better performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = window.requestAnimationFrame(function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    });
    
    // Close menu on resize if window becomes larger than mobile
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            body.style.overflow = '';
        }
    });
}
// Smooth scroll for anchor links on mobile
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
