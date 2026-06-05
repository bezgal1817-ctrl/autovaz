/* ==========================================
   CONTACT.JS — contact page form logic
========================================== */

(function () {
    const form = document.getElementById('contactPageForm');
    if (!form) return;

    const successEl = document.getElementById('cpSuccess');
    const phoneInput = document.getElementById('cpPhone');
    const nameInput = document.getElementById('cpName');
    const nameErr = document.getElementById('cpNameErr');
    const phoneErr = document.getElementById('cpPhoneErr');

    // Phone mask
    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            let v = this.value.replace(/\D/g, '');
            if (v.startsWith('8')) v = '7' + v.slice(1);
            if (!v.startsWith('7')) v = '7' + v;
            v = v.slice(0, 11);
            let out = '';
            if (v.length >= 1)  out = '+7';
            if (v.length >= 2)  out += ' (' + v.slice(1, 4);
            if (v.length >= 5)  out += ') ' + v.slice(4, 7);
            if (v.length >= 8)  out += '-' + v.slice(7, 9);
            if (v.length >= 10) out += '-' + v.slice(9, 11);
            this.value = out;
        });
        phoneInput.addEventListener('focus', function () {
            if (!this.value) this.value = '+7 (';
        });
        phoneInput.addEventListener('blur', function () {
            if (this.value === '+7 (') this.value = '';
        });
    }

    // VIN uppercase
    const vinInput = document.getElementById('cpVin');
    if (vinInput) {
        vinInput.addEventListener('input', function () {
            this.value = this.value.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '');
        });
    }

    function validateName(v) {
        return v.trim().length >= 2;
    }
    function validatePhone(v) {
        return v.replace(/\D/g, '').length === 11;
    }

    function setError(input, errEl, msg) {
        input.classList.add('cform__input--error');
        if (errEl) errEl.textContent = msg;
    }
    function clearError(input, errEl) {
        input.classList.remove('cform__input--error');
        if (errEl) errEl.textContent = '';
    }

    nameInput && nameInput.addEventListener('input', function () {
        if (validateName(this.value)) clearError(this, nameErr);
    });
    phoneInput && phoneInput.addEventListener('input', function () {
        if (validatePhone(this.value)) clearError(this, phoneErr);
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;

        if (!validateName(nameInput.value)) {
            setError(nameInput, nameErr, 'Введите ваше имя (минимум 2 символа)');
            valid = false;
        } else {
            clearError(nameInput, nameErr);
        }

        if (!validatePhone(phoneInput.value)) {
            setError(phoneInput, phoneErr, 'Введите корректный номер телефона');
            valid = false;
        } else {
            clearError(phoneInput, phoneErr);
        }

        if (!valid) {
            const firstErr = form.querySelector('.cform__input--error');
            if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        const submitBtn = form.querySelector('[type=submit]');
        const origHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Отправляем...';

        // Fire Google Sheets in parallel (no-cors — can't read response)
        fetch(GOOGLE_SHEETS_URL + '?' + new URLSearchParams({
            source:  'Страница контактов',
            name:    document.getElementById('cpName').value.trim(),
            phone:   document.getElementById('cpPhone').value.trim(),
            email:   document.getElementById('cpEmail').value.trim(),
            topic:   document.getElementById('cpTopic').value,
            car:     document.getElementById('cpCar').value.trim(),
            vin:     document.getElementById('cpVin').value.trim(),
            message: document.getElementById('cpMsg').value.trim()
        }).toString(), { method: 'GET', mode: 'no-cors' }).catch(function () {});

        fetch('https://formspree.io/f/mpqewnrv', {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        })
        .then(function (r) {
            if (r.ok) {
                form.style.opacity = '0';
                form.style.transition = 'opacity 0.3s ease';
                setTimeout(function () {
                    form.style.display = 'none';
                    successEl.style.display = 'flex';
                    successEl.offsetHeight;
                    successEl.style.opacity = '1';
                    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            } else {
                submitBtn.disabled = false;
                submitBtn.innerHTML = origHtml;
                setError(phoneInput, phoneErr, 'Ошибка отправки. Попробуйте ещё раз.');
            }
        })
        .catch(function () {
            submitBtn.disabled = false;
            submitBtn.innerHTML = origHtml;
            setError(phoneInput, phoneErr, 'Ошибка сети. Проверьте соединение.');
        });
    });
})();
