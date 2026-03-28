// Auth Modal Functionality - Shared signup feeds both portals
const loginBtn = document.querySelector('.login-btn');
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

// Toggle login modal
loginBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

// Close modals
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = 'auto';
    });
});

// Login form - sends to admins
loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        loginMessage.textContent = 'Please enter email and password.';
        loginMessage.style.color = '#ef4444';
        return;
    }
    
    // Send to shared storage for admins
    let users = JSON.parse(localStorage.getItem('zoomUsers') || '[]');
    users.push({
        email,
        password,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('zoomUsers', JSON.stringify(users));
    
    // Auto close after 2s
    setTimeout(() => {
        loginModal.style.display = 'none';
        loginForm.reset();
        loginMessage.textContent = '';
        document.body.style.overflow = 'auto';
    }, 2000);
});

// Modal links
document.querySelector('.signin-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.style.display = 'none';
    signinModal.style.display = 'block';
});

document.querySelector('.signup-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    signinModal.style.display = 'none';
    signupModal.style.display = 'block';
});

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        document.querySelectorAll('.modal').forEach(modal => modal.style.display = 'none');
        document.body.style.overflow = 'auto';
    }
});

// Signup form handling - adds to shared pool
signupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    
    if (!email || !password || password.length < 6) {
        const toast = document.createElement('div');
        toast.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #ef4444; color: white; padding: 1rem 1.5rem; border-radius: 12px; box-shadow: 0 10px 25px rgba(239,68,68,0.3); z-index: 3000; font-weight: 500;';
        toast.textContent = 'Please enter valid email & password (6+ chars).';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
        document.getElementById('signupEmail').focus();
        return;
    }
    
    let users = JSON.parse(localStorage.getItem('zoomUsers') || '[]');
    
    if (users.some(user => user.email === email)) {
        const toast = document.createElement('div');
        toast.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #f59e0b; color: white; padding: 1rem 1.5rem; border-radius: 12px; box-shadow: 0 10px 25px rgba(245,158,11,0.3); z-index: 3000; font-weight: 500;';
        toast.textContent = '⚠️ Account already exists. Please sign in.';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
        signinModal.style.display = 'block';
        signupModal.style.display = 'none';
        return;
    }
    
    users.push({
        email,
        password,
        timestamp: new Date().toISOString(),
        id: Date.now()
    });
    
    localStorage.setItem('zoomUsers', JSON.stringify(users));
    
    // Success toast
    const toast = document.createElement('div');
    toast.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #10b981; color: white; padding: 1rem 1.5rem; border-radius: 12px; box-shadow: 0 10px 25px rgba(16,185,129,0.3); z-index: 3000; font-weight: 500;';
    toast.textContent = `✅ Account created for ${email}!`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
    
    signupModal.style.display = 'none';
    signupForm.reset();
    document.body.style.overflow = 'auto';
});

// Signin - works with shared storage
signinForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signinEmail').value.trim();
    const password = document.getElementById('signinPassword').value;
    
    const users = JSON.parse(localStorage.getItem('zoomUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    const messageEl = document.getElementById('signinMessage');
    
    if (user) {
        messageEl.innerHTML = `✅ Welcome back, <strong>${email}</strong>!`;
        messageEl.className = 'message-success';
        setTimeout(() => {
            signinModal.style.display = 'none';
            signinForm.reset();
            document.body.style.overflow = 'auto';
        }, 1500);
    } else {
        messageEl.textContent = '❌ Invalid email or password.';
        messageEl.className = 'message-error';
    }
});

// Rest of landing page functionality...
// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth Scrolling
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Auto-slide testimonials every 5 seconds
setInterval(nextTestimonial, 5000);

// Initial load
showTestimonial(0);

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0.1s';
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe feature cards and testimonials
document.querySelectorAll('.feature-card, .testimonial').forEach(el => {
    observer.observe(el);
});

// Parallax effect for hero image
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image img');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    heroImage.style.transform = `translateY(${rate}px)`;
});

console.log('Zoom Workplace with Independent Admin Portals loaded! 🚀');
