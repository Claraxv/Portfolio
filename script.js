// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeToggleMobile = document.getElementById('themeToggleMobile');
const body = document.body;

function toggleTheme() {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', toggleTheme);
themeToggleMobile.addEventListener('click', toggleTheme);

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
}

// Mobile Menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    menuToggle.classList.toggle('menu-open');
});

// Close mobile menu when clicking a link
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuToggle.classList.remove('menu-open');
    });
});

// Scroll to section
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Typewriter Effect
const typewriter = document.getElementById('typewriter');
const text = 'Maria Clara';
let i = 0;

function typeEffect() {
    if (i < text.length) {
        typewriter.textContent += text.charAt(i);
        i++;
        setTimeout(typeEffect, 150);
    }
}

// Start typewriter when page loads
window.addEventListener('load', () => {
    setTimeout(typeEffect, 500);
});

// Parallax Effect for Stars
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => {
        const speed = 0.5;
        star.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Animate on Scroll
const observerOptions = {
    threshold: 0.2,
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

// Apply animation to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(section);
});

// Phone Mask
const telefoneInput = document.getElementById('telefone');

telefoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 10) {
        value = value.replace(/(\d{2})(\d)/, '($1) $2');
        value = value.replace(/(\d{4})(\d)/, '$1-$2');
    } else {
        value = value.replace(/(\d{2})(\d)/, '($1) $2');
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
        value = value.slice(0, 15);
    }
    
    e.target.value = value;
});

// Form Validation
const contactForm = document.getElementById('contactForm');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const numbers = phone.replace(/\D/g, '');
    return numbers.length >= 10;
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll('.error').forEach(error => error.textContent = '');
    document.querySelectorAll('input, textarea').forEach(field => {
        field.style.borderColor = '#ddd';
    });
    
    let hasErrors = false;
    
    // Get values
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    
    // Validate name
    if (!nome) {
        document.getElementById('nomeError').textContent = 'Nome é obrigatório';
        document.getElementById('nome').style.borderColor = '#ff0000';
        hasErrors = true;
    }
    
    // Validate phone
    if (!telefone) {
        document.getElementById('telefoneError').textContent = 'Telefone é obrigatório';
        document.getElementById('telefone').style.borderColor = '#ff0000';
        hasErrors = true;
    } else if (!validatePhone(telefone)) {
        document.getElementById('telefoneError').textContent = 'Telefone inválido';
        document.getElementById('telefone').style.borderColor = '#ff0000';
        hasErrors = true;
    }
    
    // Validate email
    if (!email) {
        document.getElementById('emailError').textContent = 'Email é obrigatório';
        document.getElementById('email').style.borderColor = '#ff0000';
        hasErrors = true;
    } else if (!validateEmail(email)) {
        document.getElementById('emailError').textContent = 'Email inválido';
        document.getElementById('email').style.borderColor = '#ff0000';
        hasErrors = true;
    }
    
    // Validate message
    if (!mensagem) {
        document.getElementById('mensagemError').textContent = 'Mensagem é obrigatória';
        document.getElementById('mensagem').style.borderColor = '#ff0000';
        hasErrors = true;
    }
    
    if (!hasErrors) {
        showToast('Mensagem enviada com sucesso! Obrigada por entrar em contato.', 'success');
        contactForm.reset();
    } else {
        showToast('Por favor, preencha todos os campos corretamente.', 'error');
    }
});

// Project Modal
const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');

const projects = {
    1: {
        title: 'Portfolio de Arte Digital',
        description: 'Um portfolio interativo desenvolvido para exibir trabalhos de arte digital. Implementado com HTML, CSS e JavaScript, incluindo galeria de imagens responsiva e animações suaves.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
        github: 'https://github.com/Claraxv',
        features: [
            'Galeria de imagens responsiva',
            'Animações CSS customizadas',
            'Design moderno e minimalista',
            'Otimizado para SEO'
        ]
    },
    2: {
        title: 'Sistema de Gerenciamento',
        description: 'Aplicação web para gerenciamento de projetos e tarefas. Desenvolvido com foco em usabilidade e experiência do usuário.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
        github: 'https://github.com/Claraxv',
        features: [
            'Interface intuitiva',
            'Sistema de autenticação',
            'Dashboard de analytics',
            'Notificações em tempo real'
        ]
    }
};

projectCards.forEach(card => {
    card.addEventListener('click', () => {
        const projectId = card.getAttribute('data-project');
        const project = projects[projectId];
        
        if (project) {
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            
            const techContainer = document.getElementById('modalTechnologies');
            techContainer.innerHTML = '';
            project.technologies.forEach(tech => {
                const tag = document.createElement('span');
                tag.className = 'tech-tag';
                tag.textContent = tech;
                techContainer.appendChild(tag);
            });
            
            const featuresList = document.getElementById('modalFeatures');
            featuresList.innerHTML = '';
            project.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresList.appendChild(li);
            });
            
            document.getElementById('modalGithub').href = project.github;
            document.getElementById('modalDemo').href = project.github;
            
            modal.classList.add('active');
        }
    });
});

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

// Header shadow on scroll
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});
