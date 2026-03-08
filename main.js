// ==========================================
// MAIN.JS - Amnesia Horizon
// JavaScript global pour tout le site
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVIGATION =====
    // Gestion du menu mobile (burger menu si tu l'ajoutes plus tard)
    const nav = document.querySelector('nav');
    let lastScroll = 0;

    // Effet de transparence/nav au scroll
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(10, 10, 20, 0.95)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.background = 'rgba(10, 10, 20, 0.8)';
        }
        
        lastScroll = currentScroll;
    });

    // ===== ANIMATIONS D'ENTRÉE =====
    // Intersection Observer pour les animations au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Sélectionner les éléments à animer
    document.querySelectorAll('.coin-card, .info-box, .virement-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // ===== COPIE RIB =====
    // Bouton pour copier l'IBAN (si présent sur la page)
    const copyIbanBtn = document.getElementById('copy-iban');
    if (copyIbanBtn) {
        copyIbanBtn.addEventListener('click', function() {
            const iban = 'FR76 1627 5205 0004 0218 2814 470';
            navigator.clipboard.writeText(iban).then(() => {
                this.textContent = '✅ Copié !';
                setTimeout(() => this.textContent = '📋 Copier l\'IBAN', 2000);
            });
        });
    }

    // ===== GESTION CGV =====
    const acceptCheckbox = document.getElementById('accept-cgv');
    const payButton = document.getElementById('payButton');

    if (acceptCheckbox && payButton) {
        payButton.disabled = true;
        payButton.style.opacity = '0.5';
        payButton.style.cursor = 'not-allowed';

        acceptCheckbox.addEventListener('change', function() {
            payButton.disabled = !this.checked;
            payButton.style.opacity = this.checked ? '1' : '0.5';
            payButton.style.cursor = this.checked ? 'pointer' : 'not-allowed';
        });
    }
});

// ===== FONCTIONS GLOBALES =====

// Ouvrir les conditions dans un nouvel onglet
function openConditionsModal() {
    window.open('conditions.html', '_blank');
}

// Animation du glitch (amélioration)
function initGlitchEffect() {
    const glitchElements = document.querySelectorAll('.glitch');
    
    glitchElements.forEach(el => {
        setInterval(() => {
            el.style.textShadow = `
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0px rgba(255,0,110,0.8),
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0px rgba(0,255,255,0.8)
            `;
            setTimeout(() => {
                el.style.textShadow = '2px 2px 0px rgba(255,0,110,0.8), -2px -2px 0px rgba(0,255,255,0.8)';
            }, 100);
        }, 3000);
    });
}

// Lancer l'effet glitch si des éléments existent
if (document.querySelector('.glitch')) {
    initGlitchEffect();
}