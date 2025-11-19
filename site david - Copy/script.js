// ============================================
// Petrica Iscusitul - Hero Section Interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll pentru link-uri de navigare
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Doar pentru anchor-uri interne
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // CTA Button - ripple effect on click
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            // Aici vei adăuga logica pentru apel telefonic sau modal
            console.log('CTA Button clicked - aici va fi logica de contact');
            
            // Exemplu: deschide link telefon (decomentează când ai numărul real)
            // window.location.href = 'tel:+40123456789';
        });
        
        // Micro-interacțiune: pulse pe hover
        ctaButton.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease';
        });
        
        ctaButton.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    }

    // Optional: Parallax subtil pentru decorative elements
    const decorativeElements = document.querySelectorAll('.deco-shape, .deco-lightning');
    
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        decorativeElements.forEach((el, index) => {
            const speed = (index + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 20;
            const y = (mouseY - 0.5) * speed * 20;
            
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // Debug mode toggle (pentru development)
    // Apasă 'd' pentru a activa/dezactiva contururile placeholder-elor
    let debugMode = false;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'd' || e.key === 'D') {
            debugMode = !debugMode;
            document.documentElement.style.setProperty(
                '--debug-outlines',
                debugMode ? '1' : '0'
            );
            console.log(`Debug mode: ${debugMode ? 'ON' : 'OFF'}`);
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const glassNavbar = document.querySelector('.glass-navbar');
    const navbarToggle = document.querySelector('.glass-navbar-toggle');
    const navbarMenu = document.querySelector('.glass-navbar-menu');
    const navLinks = document.querySelectorAll('.glass-navbar-menu a');
    
    // Scroll Effect - Enhanced blur
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            glassNavbar.classList.add('scrolled');
        } else {
            glassNavbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile Menu Toggle
    if (navbarToggle) {
        navbarToggle.addEventListener('click', () => {
            navbarToggle.classList.toggle('active');
            navbarMenu.classList.toggle('active');
        });
    }
    
    // Smooth Scroll pentru link-uri
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Închide mobile menu
                    if (navbarMenu) {
                        navbarMenu.classList.remove('active');
                    }
                    if (navbarToggle) {
                        navbarToggle.classList.remove('active');
                    }
                    
                    // Scroll smooth cu offset pentru navbar
                    const navbarHeight = glassNavbar.offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 40;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Închide mobile menu când se dă click în afara lui
    document.addEventListener('click', (e) => {
        if (navbarMenu && navbarMenu.classList.contains('active')) {
            if (!navbarMenu.contains(e.target) && !navbarToggle.contains(e.target)) {
                navbarMenu.classList.remove('active');
                navbarToggle.classList.remove('active');
            }
        }
    });
});

// Add pulse animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);