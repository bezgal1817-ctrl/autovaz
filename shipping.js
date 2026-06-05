/* shipping.js — callback form on shipping page */

(function () {
  const form    = document.getElementById('shpForm');
  const success = document.getElementById('shpSuccess');
  const phoneEl = document.getElementById('shpPhone');
  const nameEl  = document.getElementById('shpName');
  const phoneErr = document.getElementById('shpPhoneErr');
  const nameErr  = document.getElementById('shpNameErr');
  const submit  = document.getElementById('shpSubmit');

  if (!form) return;

  /* Phone mask */
  phoneEl.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '');
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (v.length > 0 && !v.startsWith('7')) v = '7' + v;
    v = v.slice(0, 11);
    let f = '';
    if (v.length > 0) f = '+7';
    if (v.length > 1) f += ' (' + v.slice(1, 4);
    if (v.length >= 4) f += ') ' + v.slice(4, 7);
    if (v.length >= 7) f += '-' + v.slice(7, 9);
    if (v.length >= 9) f += '-' + v.slice(9, 11);
    this.value = f;
    if (phoneErr.textContent) phoneErr.textContent = '';
    phoneEl.classList.remove('error');
  });

  nameEl.addEventListener('input', function () {
    if (nameErr.textContent) nameErr.textContent = '';
    nameEl.classList.remove('error');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const phone = phoneEl.value.replace(/\D/g, '');
    if (phone.length < 11) {
      phoneErr.textContent = 'Введите корректный номер телефона';
      phoneEl.classList.add('error');
      valid = false;
    }

    if (!valid) return;

    const origHtml = submit.innerHTML;
    submit.disabled = true;
    submit.innerHTML = 'Отправляем...';

    // Fire Google Sheets in parallel (no-cors — can't read response)
    fetch(GOOGLE_SHEETS_URL + '?' + new URLSearchParams({
      source:  'Страница доставки',
      name:    nameEl.value.trim(),
      phone:   phoneEl.value.trim(),
      message: document.getElementById('shpMsg').value.trim()
    }).toString(), { method: 'GET', mode: 'no-cors' }).catch(function () {});

    fetch('https://formspree.io/f/mpqewnrv', {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
    .then(function (r) {
      if (r.ok) {
        form.style.display = 'none';
        success.style.display = 'flex';
      } else {
        submit.disabled = false;
        submit.innerHTML = origHtml;
        phoneErr.textContent = 'Ошибка отправки. Попробуйте ещё раз.';
        phoneEl.classList.add('error');
      }
    })
    .catch(function () {
      submit.disabled = false;
      submit.innerHTML = origHtml;
      phoneErr.textContent = 'Ошибка сети. Проверьте соединение.';
      phoneEl.classList.add('error');
    });
  });
})();
