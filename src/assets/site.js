const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Kontaktformular: sendet an kontakt.php und zeigt die Antwort auf der Seite. Ohne JavaScript greift der normale Formularversand.
const form = document.getElementById('anfrage');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type=submit]');
  const files = [...form.querySelector('input[type=file]').files];
  status.className = 'form-status';
  if (files.length > 3 || files.some((f) => f.size > 8 * 1024 * 1024)) {
    status.textContent = 'Bitte senden Sie höchstens 3 Fotos mit jeweils maximal 8 MB.';
    status.classList.add('error');
    return;
  }
  if (document.documentElement.dataset.entwurf) {
    status.textContent = 'Dies ist ein Entwurf: Das Formular sendet hier noch nicht. Auf der fertigen Seite geht die Nachricht an info@nb-wohnen.de.';
    return;
  }
  button.disabled = true;
  status.textContent = 'Nachricht wird gesendet …';
  let ok = false;
  let message = 'Die Nachricht konnte nicht gesendet werden. Bitte rufen Sie uns an: 0611 300269.';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    const data = await res.json();
    ok = data.ok;
    message = data.message;
  } catch {}
  status.textContent = message;
  status.classList.add(ok ? 'ok' : 'error');
  button.disabled = false;
  if (ok) form.reset();
});
