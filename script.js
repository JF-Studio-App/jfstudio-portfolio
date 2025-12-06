document.addEventListener('DOMContentLoaded', function() {
    // 1. Rolagem Suave (Smooth Scrolling)
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Simulação de Envio de Contato
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            // ATENÇÃO: Para realmente receber o email, você precisará integrar
            // um serviço como Formspree, EmailJS ou um backend.
            alert('Agradecemos seu contato! Sua mensagem foi enviada (simulação). O JFStudio responderá em breve.');
            
            contactForm.reset();
        });
    }
});