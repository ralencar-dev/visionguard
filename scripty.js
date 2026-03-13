const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth Scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        nav.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

const cursor = document.querySelector('.cursor');
const cursor2 = document.querySelector('.cursor2');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor2.style.left = e.clientX + 'px';
    cursor2.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursor2.style.transform = 'scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor2.style.transform = 'scale(1)';
    });
});

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + (target > 100 ? '%' : 'h');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (target > 100 ? '%' : 'h');
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Scroll Animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.card, .benefit-item, .stat');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// WhatsApp Integration
function openWhatsApp() {
    const message = `Olá! Gostaria de agendar uma demonstração gratuita do EPI Vision para minha empresa.`;
    const phone = '5511999999999'; // Substitua pelo seu número
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    
    // Abre WhatsApp no desktop ou mobile
    window.open(url, '_blank');
    
    // Efeito de sucesso
    showSuccessMessage();
}

// Mensagem de Sucesso
function showSuccessMessage() {
    const successMsg = document.createElement('div');
    successMsg.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #00c6ff, #0077ff);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            box-shadow: 0 20px 40px rgba(0, 198, 255, 0.4);
            z-index: 10000;
            font-weight: 600;
            transform: translateX(400px);
            transition: all 0.5s ease;
        ">
            <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
            Abrindo WhatsApp...
        </div>
    `;
    
    document.body.appendChild(successMsg);
    
    // Animação de entrada
    setTimeout(() => {
        successMsg.firstChild.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove após 3 segundos
    setTimeout(() => {
        successMsg.firstChild.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(successMsg);
        }, 500);
    }, 3000);
}

// Parallax Effect para Hero Particles
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-particles');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    animateCounters();
    handleScrollAnimations();
    
    // Previne zoom no iOS
    document.addEventListener('touchstart', function(event) {
        if (event.touches.length > 1) {
            event.preventDefault();
        }
    });
    
    // Loading Animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Performance Optimization
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(() => {
            handleScrollAnimations();
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);