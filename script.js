// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Mobile menu toggle
const mobileBtn = document.querySelector('.mobile-btn');
const primaryMenu = document.getElementById('primary-menu');
if (mobileBtn && primaryMenu) {
  mobileBtn.addEventListener('click', () => {
    const isOpen = primaryMenu.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

// EmailJS for contact form (only on contact page)
if (document.getElementById('contact-form')) {
    emailjs.init("user_xxxxxxxxxxxxx");
    document.getElementById('contact-form').addEventListener('submit', function(event) {
        event.preventDefault();
        emailjs.sendForm('service_xxxxxxxxx', 'template_xxxxx', this)
            .then(function() {
                alert('¡Mensaje enviado exitosamente!');
            }, function(error) {
                alert('Error al enviar el mensaje: ' + JSON.stringify(error));
            });
    });
}

// Hero video autoplay fallback
const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.setAttribute('playsinline','');
  heroVideo.setAttribute('preload','auto');
  const tryPlay = () => heroVideo.play().catch(()=>{});
  window.addEventListener('load', tryPlay);
  document.addEventListener('visibilitychange', tryPlay, { once:true });
  const kick = () => { tryPlay(); document.removeEventListener('click', kick); };
  document.addEventListener('click', kick, { once:true });
}
