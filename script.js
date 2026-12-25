// ===== MENU MOBILE (simples) =====
// O menu é ocultado via CSS em telas pequenas; aqui adicionamos um toggle se necessário.
// Como o header usa links de âncora, o scroll suave já é feito via CSS.

document.addEventListener('DOMContentLoaded', () => {

    // ===== SCROLL SUAVE PARA LINKS INTERNOS =====
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = document.querySelector('.header').offsetHeight + 10;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== FORMULÁRIO DE CONTATO =====
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const servico = document.getElementById('servico').value;
            const mensagem = document.getElementById('mensagem').value.trim();

            if (!nome || !telefone || !servico) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }

            // Simulação de envio (aqui você pode integrar com API, WhatsApp ou e-mail)
            const texto = `Olá! Meu nome é ${nome}. Meu telefone é ${telefone}. Preciso do serviço: ${servico}. Mensagem: ${mensagem || 'Sem mensagem adicional.'}`;
            const url = `https://wa.me/5511999999999?text=${encodeURIComponent(texto)}`;

            // Exibe confirmação e abre o WhatsApp
            alert('Solicitação enviada! Você será redirecionado para o WhatsApp para finalizar o atendimento.');
            window.open(url, '_blank');

            // Limpa o formulário
            form.reset();
        });
    }

    // ===== ANIMAÇÃO AO ROLAR (fade-in simples) =====
    const revealElements = document.querySelectorAll('.service-card, .feature, .stat-card, .about-card');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('revealed');
            }
        });
    };

    // Adiciona classe inicial via JS para não quebrar sem JS
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Estilo quando revelado
    const style = document.createElement('style');
    style.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);

    // ===== MÁSCARA SIMPLES DE TELEFONE =====
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);

            if (value.length > 6) {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
            } else if (value.length > 2) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            } else if (value.length > 0) {
                value = `(${value}`;
            }

            this.value = value;
        });
    }

    // ===== DESTAQUE NO MENU ATIVO (opcional) =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'var(--accent)';
            }
        });
    });

});
