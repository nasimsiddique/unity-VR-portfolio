// ===== NAVIGATION & SCROLL HANDLING ==

// Scroll detection for header
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    updateActiveSection();
});

// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Update active navigation link based on scroll position
function updateActiveSection() {
    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    const scrollPosition = window.scrollY + 100;
    
    for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop;
            const offsetBottom = offsetTop + element.offsetHeight;
            
            if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                // Update desktop nav
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.dataset.section === sectionId) {
                        link.classList.add('active');
                    }
                });
                break;
            }
        }
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.querySelector('.mobile-menu-btn i');
    
    if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuBtn.classList.remove('fa-times');
        menuBtn.classList.add('fa-bars');
    } else {
        mobileMenu.classList.add('active');
        menuBtn.classList.remove('fa-bars');
        menuBtn.classList.add('fa-times');
    }
}

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(event.target) && 
        !menuBtn.contains(event.target)) {
        toggleMobileMenu();
    }
});

// ===== FORM HANDLING =====

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // Log to console (in production, this would send to a backend)
    console.log('Form submitted:', formData);
    
    // Store in localStorage for demonstration
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    submissions.push({
        ...formData,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    
    // Show success toast
    showToast();
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// ===== TOAST NOTIFICATION =====

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    
    // Hide after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}

// ===== ANIMATIONS ON SCROLL =====

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Animate cards on scroll
    const cards = document.querySelectorAll('.card, .project-card, .skill-card, .cert-card, .stat-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Animate progress bars when they come into view
    const progressBars = document.querySelectorAll('.progress-fill');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
            }
        });
    }, observerOptions);
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
});

// ===== PROJECT CARD HOVER EFFECTS =====

document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const image = card.querySelector('.project-image');
        
        card.addEventListener('mouseenter', () => {
            // Add hover class for additional effects if needed
            card.classList.add('hovered');
        });
        
        card.addEventListener('mouseleave', () => {
            // Remove hover class
            card.classList.remove('hovered');
        });
    });
});

// ===== UTILITY FUNCTIONS =====

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced scroll handler with debounce
const debouncedScroll = debounce(() => {
    updateActiveSection();
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ===== KEYBOARD NAVIGATION =====

document.addEventListener('keydown', (event) => {
    // Close mobile menu on Escape
    if (event.key === 'Escape') {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    }
});

// ===== PERFORMANCE OPTIMIZATIONS =====

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== CONSOLE MESSAGE =====

console.log('%c👾 Welcome to Nasimuddin Siddique\'s Portfolio!', 
    'font-size: 20px; font-weight: bold; color: #00d9ff;');
console.log('%cUnity Game Developer | VR Developer', 
    'font-size: 14px; color: #d946ef;');
console.log('%cInterested in collaboration? Reach out via the contact form!', 
    'font-size: 12px; color: #cbd5e1;');

// ===== ANALYTICS & TRACKING (Optional) =====

// Track section views
function trackSectionView(sectionName) {
    // This would integrate with Google Analytics or similar
    console.log(`Section viewed: ${sectionName}`);
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const btnText = e.target.textContent.trim();
        console.log(`Button clicked: ${btnText}`);
    });
});

// ===== EASTER EGG =====

let konami = [];
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konami.push(e.key);
    konami = konami.slice(-konamiCode.length);
    
    if (konami.join('') === konamiCode.join('')) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        console.log('🎮 Konami Code activated! You found the easter egg!');
    }
});

// ===== DYNAMIC YEAR IN FOOTER =====

document.addEventListener('DOMContentLoaded', () => {
    const copyrightElement = document.querySelector('.copyright');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.textContent = `© ${currentYear} All rights reserved.`;
    }
});

// ===== LOCAL STORAGE MANAGEMENT =====

// Function to view all contact form submissions (for demo purposes)
function viewSubmissions() {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    console.table(submissions);
    return submissions;
}

// Function to clear submissions
function clearSubmissions() {
    localStorage.removeItem('contactSubmissions');
    console.log('All submissions cleared!');
}

// Make functions available in console
window.viewSubmissions = viewSubmissions;
window.clearSubmissions = clearSubmissions;

// Log helper message
console.log('%cDevelopment Tools:', 'font-weight: bold; color: #00d9ff;');
console.log('- viewSubmissions() : View all contact form submissions');
console.log('- clearSubmissions() : Clear all stored submissions');
