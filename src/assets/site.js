const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Kontaktformular ohne Server: öffnet das E-Mail-Programm mit vorausgefüllter Nachricht.
document.getElementById('anfrage')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('nachricht')}\n\nName: ${f.get('name')}\nTelefon: ${f.get('telefon') || '-'}`;
  location.href = `mailto:info@nb-wohnen.de?subject=${encodeURIComponent('Anfrage über die Website')}&body=${encodeURIComponent(body)}`;
});
