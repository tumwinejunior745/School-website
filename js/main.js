// Page Loading Screen
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    }
});

// Scroll Progress Bar
const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
document.body.appendChild(progressBar);

function updateProgressBar() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
}

window.addEventListener('scroll', updateProgressBar);

// Scroll to Top Button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.innerHTML = '↑';
document.body.appendChild(scrollToTopBtn);

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

// Header Scroll Effect
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Fade-in Animation on Scroll
const fadeElements = document.querySelectorAll('section');
fadeElements.forEach(el => el.classList.add('fade-in'));

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

fadeElements.forEach(el => observer.observe(el));

// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav ul');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('show');
        const icon = navToggle.textContent;
        navToggle.textContent = mainNav.classList.contains('show') ? '✕' : '☰';
    });
    
    // Close menu when clicking a link
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('show');
            navToggle.textContent = '☰';
        });
    });
}

// Hero Slideshow with Ken Burns Effect
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

if (slides.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.transform = 'scale(1)';
        });
        slides[index].classList.add('active');
        
        // Add Ken Burns zoom effect
        setTimeout(() => {
            slides[index].style.transition = 'transform 6s ease-in-out';
            slides[index].style.transform = 'scale(1.1)';
        }, 50);
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
        resetInterval();
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-advance slides every 5 seconds
    slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const hero = document.getElementById('hero-slideshow');
    if (hero) {
        hero.addEventListener('mouseenter', () => clearInterval(slideInterval));
        hero.addEventListener('mouseleave', () => resetInterval());
    }
}

// Dynamic Quote Rotation with Fade Effect
const quotes = [
    { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
    { text: "The function of education is to teach one to think intensively and to think critically.", author: "Martin Luther King Jr." },
    { text: "Education is not preparation for life; education is life itself.", author: "John Dewey" },
    { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
    { text: "In learning you will teach, and in teaching you will learn.", author: "Phil Collins" },
    { text: "The mind is not a vessel to be filled, but a fire to be kindled.", author: "Plutarch" }
];

const quoteElement = document.getElementById('dynamic-quote');
if (quoteElement) {
    let currentQuote = 0;
    const quoteSection = quoteElement.closest('.quote-section');
    
    function rotateQuote() {
        // Fade out
        quoteElement.style.opacity = '0';
        quoteElement.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            currentQuote = (currentQuote + 1) % quotes.length;
            quoteElement.textContent = `"${quotes[currentQuote].text}"`;
            quoteElement.nextElementSibling.textContent = `- ${quotes[currentQuote].author}`;
            
            // Fade in
            quoteElement.style.opacity = '1';
            quoteElement.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Add transition to quote element
    quoteElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    
    setInterval(rotateQuote, 6000);
}

// Enhanced Form Validation with Real-time Feedback
const registrationForm = document.getElementById('registrationForm');
if (registrationForm) {
    const formInputs = registrationForm.querySelectorAll('input, select, textarea');
    
    // Real-time validation
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    function validateField(field) {
        let isValid = true;
        let errorMsg = '';
        
        switch(field.id) {
            case 'parentName':
            case 'studentName':
                if (field.value.trim().length < 3) {
                    isValid = false;
                    errorMsg = 'Please enter a valid name (at least 3 characters)';
                }
                break;
                
            case 'email':
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(field.value)) {
                    isValid = false;
                    errorMsg = 'Please enter a valid email address';
                }
                break;
                
            case 'phone':
                const phonePattern = /^[\+]?[\d\s\-]{7,15}$/;
                if (!phonePattern.test(field.value)) {
                    isValid = false;
                    errorMsg = 'Please enter a valid phone number';
                }
                break;
                
            case 'gradeLevel':
                if (!field.value) {
                    isValid = false;
                    errorMsg = 'Please select a grade level';
                }
                break;
        }
        
        const errorElement = document.getElementById(field.id + 'Error');
        if (errorElement) {
            errorElement.textContent = errorMsg;
        }
        
        if (!isValid) {
            field.style.borderColor = '#dc3545';
            field.classList.add('error');
        } else {
            field.style.borderColor = '#28a745';
            field.classList.remove('error');
        }
        
        return isValid;
    }
    
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        
        // Validate all fields
        formInputs.forEach(input => {
            if (input.hasAttribute('required') && !validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            // Show success animation
            const submitBtn = registrationForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✓ Submitted!';
            submitBtn.style.background = 'linear-gradient(135deg, #28a745, #34d058)';
            
            setTimeout(() => {
                alert('Thank you! Your registration has been submitted successfully. We will contact you soon.');
                registrationForm.reset();
                formInputs.forEach(input => {
                    input.style.borderColor = '#ced4da';
                    input.classList.remove('error');
                });
                document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
            }, 1000);
        } else {
            // Scroll to first error
            const firstError = registrationForm.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add staggered animation delays to grid items
const gridContainers = document.querySelectorAll('.features-grid, .program-cards, .gallery-grid');
gridContainers.forEach(container => {
    const items = container.children;
    Array.from(items).forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});

// Image lazy loading enhancement
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add hover sound effect placeholder (optional enhancement)
const interactiveElements = document.querySelectorAll('.btn, .feature-card, .gallery-item');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// Console welcome message
console.log('%c Welcome to Buddo Junior School Website! ', 'background: linear-gradient(135deg, #0056b3, #28a745); color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
console.log('%c Built with ❤️ for quality education ', 'color: #0056b3; font-size: 12px;');
