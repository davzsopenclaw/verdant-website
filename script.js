// ========================================
// Verdant Education - Main JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // Language Toggle
    // ========================================
    const langEnBtn = document.getElementById('lang-en');
    const langZhBtn = document.getElementById('lang-zh');
    const body = document.body;
    
    // Get all translatable elements
    const translatableElements = document.querySelectorAll('[data-en][data-zh]');
    
    function setLanguage(lang) {
        if (lang === 'zh') {
            body.classList.add('zh');
            langZhBtn.classList.add('active');
            langEnBtn.classList.remove('active');
            
            translatableElements.forEach(el => {
                el.textContent = el.getAttribute('data-zh');
            });
            
            // Update HTML lang attribute
            document.documentElement.lang = 'zh';
            
            // Save preference
            localStorage.setItem('verdant-lang', 'zh');
        } else {
            body.classList.remove('zh');
            langEnBtn.classList.add('active');
            langZhBtn.classList.remove('active');
            
            translatableElements.forEach(el => {
                el.textContent = el.getAttribute('data-en');
            });
            
            document.documentElement.lang = 'en';
            localStorage.setItem('verdant-lang', 'en');
        }
    }
    
    // Check for saved preference or browser language
    const savedLang = localStorage.getItem('verdant-lang');
    const browserLang = navigator.language.toLowerCase();
    
    if (savedLang) {
        setLanguage(savedLang);
    } else if (browserLang.startsWith('zh')) {
        setLanguage('zh');
    }
    
    // Event listeners
    langEnBtn.addEventListener('click', () => setLanguage('en'));
    langZhBtn.addEventListener('click', () => setLanguage('zh'));
    
    // ========================================
    // Mobile Menu
    // ========================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('mobile-open');
        });
    }
    
    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks.classList.contains('mobile-open')) {
                    navLinks.classList.remove('mobile-open');
                    mobileMenuBtn.classList.remove('active');
                }
            }
        });
    });
    
    // ========================================
    // Navbar Scroll Effect
    // ========================================
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // ========================================
    // Intersection Observer for Animations
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe cards and sections
    document.querySelectorAll('.credential-card, .testimonial-card, .course-type').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add animate-in styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    // ========================================
    // Stats Counter Animation
    // ========================================
    const stats = document.querySelectorAll('.stat-number');
    let statsAnimated = false;
    
    function animateStats() {
        if (statsAnimated) return;
        
        stats.forEach(stat => {
            const target = stat.textContent;
            const isNumeric = /^\d+/.test(target);
            
            if (isNumeric) {
                const num = parseInt(target);
                const suffix = target.replace(/^\d+/, '');
                let current = 0;
                const increment = num / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= num) {
                        stat.textContent = target;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, 30);
            }
        });
        
        statsAnimated = true;
    }
    
    // Observe hero stats
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateStats();
                statsObserver.unobserve(heroStats);
            }
        }, { threshold: 0.5 });
        
        statsObserver.observe(heroStats);
    }
    
    // ========================================
    // Contact Form Submission
    // ========================================
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.form-submit');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<span>Submitting...</span>';
            submitBtn.disabled = true;
            
            try {
                const formData = new FormData(this);
                const response = await fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Success
                    submitBtn.innerHTML = '<span>✓ Submitted!</span>';
                    submitBtn.style.background = '#10b981';
                    this.reset();
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                    }, 3000);
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                submitBtn.innerHTML = '<span>Error - Try Again</span>';
                submitBtn.style.background = '#ef4444';
                submitBtn.disabled = false;
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                }, 3000);
            }
        });
    }
    
    // ========================================
    // WhatsApp Pre-filled Message
    // ========================================
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        if (!link.href.includes('text=')) {
            const currentLang = body.classList.contains('zh') ? 'zh' : 'en';
            const message = currentLang === 'zh' 
                ? '你好，我对 Verdant 补习班感兴趣。请问可以了解更多吗？'
                : "Hi, I'm interested in Verdant tuition. I'd like to know more about your courses.";
            
            link.href = `https://wa.me/6581571797?text=${encodeURIComponent(message)}`;
        }
    });
});
