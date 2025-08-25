document.addEventListener('DOMContentLoaded', function() {

    // ===== EFECTO DE MÁQUINA DE ESCRIBIR (TYPED.JS) =====
    // Asegúrate de que el elemento existe antes de inicializar Typed.js
    const typedElement = document.querySelector('#typed-text');
    if (typedElement) {
        const options = {
            strings: [
                "Estudiante de Ingeniería de Software.",
                "Desarrollador Front-End.",
                "Creador de soluciones web."
            ],
            typeSpeed: 50,  // Velocidad de escritura
            backSpeed: 25,  // Velocidad de borrado
            backDelay: 1500, // Pausa antes de borrar
            startDelay: 500, // Pausa antes de empezar
            loop: true      // Repetir la animación
        };
        new Typed('#typed-text', options);
    }
    
    // ===== ANIMACIÓN DE SCROLL (INTERSECTION OBSERVER) =====
    // Esta función detecta cuando un elemento entra en la pantalla y le añade una clase
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.3, // El elemento se considera visible cuando un 30% está en pantalla
        rootMargin: "0px 0px -50px 0px" // Reduce el "área de detección"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Deja de observar el elemento una vez animado
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // ===== BOOTSTRAP SCROLLSPY =====
    // Activa el resaltado de la barra de navegación según la sección visible
    const mainNav = document.body;
    if (mainNav) {
        const scrollSpy = new bootstrap.ScrollSpy(document.body, {
            target: '#navbar',
            offset: 80 // Ajusta este valor si la navbar cambia de tamaño
        });
    }

});