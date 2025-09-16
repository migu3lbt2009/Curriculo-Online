// Detectar elementos para animação
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('show');
    });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// ==================== Cookies + Tema ====================
function setCookie(name, value, days) {
    let d = new Date();
    d.setTime(d.getTime() + (days*24*60*60*1000));
    document.cookie = name + "=" + value + ";expires=" + d.toUTCString() + ";path=/";
}

function getCookie(name) {
    let nameEQ = name + "=";
    let ca = document.cookie.split(';');
    for(let i=0;i<ca.length;i++) {
        let c = ca[i];
        while (c.charAt(0)==' ') c = c.substring(1,c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
    }
    return null;
}

const body = document.body;
const toggleBtn = document.getElementById('theme-toggle');

// Aplica tema salvo
if (getCookie("theme") === "dark") {
    body.classList.add("dark");
    toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

// Alternar tema
toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
        setCookie("theme","dark",365);
        toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        setCookie("theme","light",365);
        toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
});

// Formulário de contato
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulação de envio
        const formData = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            mensagem: document.getElementById('mensagem').value
        };
        
        // Aqui você normalmente faria uma requisição AJAX para um backend
        console.log('Dados do formulário:', formData);
        
        // Feedback para o usuário
        alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
        contactForm.reset();
    });
}

// Adicionar ano atual no footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.querySelector('footer p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
});