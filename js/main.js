// JS listo para animaciones o interacciones futuras
document.addEventListener('DOMContentLoaded', () => {
  console.log('Amitabha listo 🌿');

  // FIX: Offcanvas + navegación por anclas
  const menuLinks = document.querySelectorAll('#menuMobile a.nav-link');

  menuLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');

      // Solo actuar si es un ancla
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();

        const targetSection = document.querySelector(targetId);
        const offcanvasEl = document.getElementById('menuMobile');
        const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);

        // Cerrar offcanvas
        if (offcanvasInstance) {
          offcanvasInstance.hide();
        }

        // Scroll suave luego de cerrar el menú
        setTimeout(() => {
          if (targetSection) {
            targetSection.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }, 300); // tiempo de animación del offcanvas
      }
    });
  });
});
