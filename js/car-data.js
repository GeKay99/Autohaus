document.addEventListener('DOMContentLoaded', () => {

    // --- HILFSFUNKTIONEN FEHLER ---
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

    // --- 1. FAHRZEUG LOGIK (gekürzt, die Liste bleibt gleich wie vorher) ---
    // (Füge hier deine lange carDatabase Liste wieder ein, ich kürze sie der Übersicht halber)
    const carDatabase = {
        "Audi": ["A1", "A3", "A4", "A5", "A6", "Q2", "Q3", "Q5", "Q7", "TT", "Sonstige"],
        "BMW": ["1er", "2er", "3er", "4er", "5er", "7er", "X1", "X3", "X5", "Z4", "Sonstige"],
        "Mercedes-Benz": ["A-Klasse", "B-Klasse", "C-Klasse", "E-Klasse", "S-Klasse", "GLA", "GLC", "GLE", "Vito", "Sonstige"],
        "Volkswagen": ["Golf", "Polo", "Passat", "Tiguan", "Touran", "T-Roc", "Caddy", "Bus/Multivan", "Up", "Sonstige"],
        "Opel": ["Corsa", "Astra", "Insignia", "Mokka", "Crossland", "Grandland", "Zafira", "Adam", "Sonstige"],
        "Ford": ["Fiesta", "Focus", "Mondeo", "Kuga", "Puma", "Mustang", "Transit", "Sonstige"],
        "Skoda": ["Fabia", "Octavia", "Superb", "Kodiaq", "Karoq", "Kamiq", "Sonstige"],
        "Seat / Cupra": ["Ibiza", "Leon", "Ateca", "Arona", "Formentor", "Sonstige"],
        "Renault": ["Clio", "Megane", "Captur", "Twingo", "Zoe", "Sonstige"],
        "Hyundai": ["i10", "i20", "i30", "Tucson", "Kona", "Santa Fe", "Sonstige"],
        "Toyota": ["Yaris", "Corolla", "RAV4", "C-HR", "Aygo", "Sonstige"],
        "Fiat": ["500", "Panda", "Tipo", "Ducato", "Sonstige"],
        "Peugeot": ["208", "308", "2008", "3008", "5008", "Sonstige"],
        "Mazda": ["2", "3", "6", "CX-30", "CX-5", "MX-5", "Sonstige"],
        "Andere": ["Bitte Modell eingeben"]
    };

    const makeSelect = document.getElementById('car-make');
    const modelSelect = document.getElementById('car-model');

    if (makeSelect && modelSelect) {
        // Dropdown füllen
        const brands = Object.keys(carDatabase).sort((a,b) => (a==="Andere"?1:(b==="Andere"?-1:a.localeCompare(b))));
        brands.forEach(b => {
            const opt = document.createElement('option');
            opt.value = b; opt.textContent = b;
            makeSelect.appendChild(opt);
        });
        makeSelect.addEventListener('change', function() {
            modelSelect.innerHTML = '<option value="" disabled selected>Bitte Modell wählen...</option>';
            if (this.value && carDatabase[this.value]) {
                modelSelect.disabled = false;
                carDatabase[this.value].forEach(m => {
                    const opt = document.createElement('option');
                    opt.value = m; opt.textContent = m;
                    modelSelect.appendChild(opt);
                });
            }
        });
    }

    // --- 2. VALIDIERUNG FÜR ANKAUF FORMULAR ---
    
    // NAME VALIDIERUNG (Keine Zahlen, keine Sonderzeichen außer -)
    const nameInput = document.getElementById('ankauf-name');
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            const val = this.value.trim();
            // Erlaubt: Buchstaben (auch Umlaute), Leerzeichen, Bindestrich. VERBIETET: Zahlen, andere Zeichen.
            const nameRegex = /^[a-zA-ZäöüÄÖÜß\s\-]+$/;
            
            if (val.length > 0 && !nameRegex.test(val)) {
                showError(this, "Bitte geben Sie einen gültigen Namen ein (keine Zahlen/Sonderzeichen).");
            } else {
                clearError(this);
            }
        });
        nameInput.addEventListener('input', () => clearError(nameInput));
    }

    // TELEFON VALIDIERUNG (Nur Zahlen, +, Leerzeichen)
    const phoneInput = document.getElementById('ankauf-phone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            const val = this.value.trim();
            // Erlaubt: Zahlen, +, Leerzeichen. VERBIETET: Buchstaben.
            const phoneRegex = /^[0-9\+\s]+$/;
            
            if (val.length > 0 && !phoneRegex.test(val)) {
                showError(this, "Ungültige Telefonnummer (keine Buchstaben erlaubt).");
            } else {
                clearError(this);
            }
        });
        phoneInput.addEventListener('input', () => clearError(phoneInput));
    }

    // EMAIL VALIDIERUNG
    const emailInput = document.getElementById('ankauf-email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const val = this.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (val.length > 0 && !emailRegex.test(val)) {
                showError(this, "Bitte überprüfen Sie das E-Mail-Format.");
            } else {
                clearError(this);
            }
        });
        emailInput.addEventListener('input', () => clearError(emailInput));
    }

    // EZ und KM Formatierung (wie gehabt)
    const ezInput = document.getElementById('ez');
    if (ezInput) {
        ezInput.addEventListener('input', function() {
            clearError(this);
            let val = this.value.replace(/\D/g, '');
            if(val.length > 2) val = val.substring(0,2)+'/'+val.substring(2,6);
            this.value = val;
        });
        ezInput.addEventListener('blur', function() {
            if(this.value.length === 0) return;
            // Einfache Prüfung auf Länge und Slash
            if(this.value.length < 7 || !this.value.includes('/')) {
                showError(this, "Format MM/JJJJ (z.B. 05/2019)");
            }
            // Hier könnte deine Datumslogik von vorhin rein
        });
    }

    const kmInput = document.getElementById('km');
    if (kmInput) {
        kmInput.addEventListener('input', function() {
            let val = this.value.replace(/\D/g, '');
            if(val) this.value = new Intl.NumberFormat('de-DE').format(val);
        });
    }
});