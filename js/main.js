document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MENÜ & STICKY HEADER (Bestehender Code) ---
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-link, .btn-primary').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }

    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        });
    }

    // --- 2. GOOGLE MAPS DSGVO (Bestehender Code) ---
    const loadMapBtn = document.getElementById('load-map-btn');
    const mapIframe = document.getElementById('map-iframe');
    const mapOverlay = document.querySelector('.map-placeholder-overlay');
    if (loadMapBtn && mapIframe) {
        loadMapBtn.addEventListener('click', () => {
            const source = mapIframe.getAttribute('data-src');
            mapIframe.setAttribute('src', source);
            mapOverlay.style.display = 'none';
        });
    }

    // --- 3. VALIDIERUNG FÜR KONTAKTFORMULAR (NEU) ---
    const kontaktForm = document.getElementById('kontakt-form');

    if (kontaktForm) {
        // Hilfsfunktionen (Lokal für dieses Skript)
        function showError(input, msg) {
            const parent = input.parentElement;
            let errorEl = parent.querySelector('.error-message');
            if (!errorEl) {
                errorEl = document.createElement('div');
                errorEl.className = 'error-message';
                parent.appendChild(errorEl);
            }
            errorEl.textContent = msg;
            input.classList.add('input-error');
        }

        function clearError(input) {
            const parent = input.parentElement;
            const errorEl = parent.querySelector('.error-message');
            if (errorEl) errorEl.remove();
            input.classList.remove('input-error');
        }

        // A. NAME (Keine Zahlen, keine Sonderzeichen)
        const nameInput = document.getElementById('kontakt-name');
        if (nameInput) {
            nameInput.addEventListener('blur', function() {
                const val = this.value.trim();
                const nameRegex = /^[a-zA-ZäöüÄÖÜß\s\-]+$/; // Nur Buchstaben, Leerzeichen, Bindestrich
                if (val.length > 0 && !nameRegex.test(val)) {
                    showError(this, "Bitte geben Sie einen gültigen Namen ein (keine Zahlen).");
                } else {
                    clearError(this);
                }
            });
            nameInput.addEventListener('input', () => clearError(nameInput));
        }

        // B. EMAIL FORMAT
        const emailInput = document.getElementById('kontakt-email');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const val = this.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (val.length > 0 && !emailRegex.test(val)) {
                    showError(this, "Ungültiges E-Mail-Format.");
                } else {
                    clearError(this);
                }
            });
            emailInput.addEventListener('input', () => clearError(emailInput));
        }

        // C. TELEFON (Nur +, Zahlen, Leerzeichen)
        const phoneInput = document.getElementById('kontakt-phone');
        if (phoneInput) {
            phoneInput.addEventListener('blur', function() {
                const val = this.value.trim();
                const phoneRegex = /^[0-9\+\s]+$/;
                if (val.length > 0 && !phoneRegex.test(val)) {
                    showError(this, "Nur Zahlen und '+' erlaubt.");
                } else {
                    clearError(this);
                }
            });
            phoneInput.addEventListener('input', () => clearError(phoneInput));
        }
    }
        // --- 4. NEU: ÖFFNUNGSZEITEN MODAL ---
            const modal = document.getElementById('hours-modal');
            const openBtn = document.getElementById('open-hours-btn');
            const closeBtn = document.querySelector('.close-modal');

            if (modal && openBtn && closeBtn) {
                // Öffnen
                openBtn.addEventListener('click', () => {
                    modal.classList.add('show');
                });

                // Schließen per X
                closeBtn.addEventListener('click', () => {
                    modal.classList.remove('show');
                });

                // Schließen per Klick neben das Fenster
                window.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        modal.classList.remove('show');
                    }
                });
            }
});