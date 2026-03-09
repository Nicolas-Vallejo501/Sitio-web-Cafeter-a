document.addEventListener('DOMContentLoaded', function() {

    const drinkButtons = document.querySelectorAll(".banner-botones-fila .miniBtn");
    const bannerImage = document.getElementById("dynamic-image");

    function changeImage(newSrc){
        bannerImage.style.opacity = "0";

        setTimeout(()=>{
            bannerImage.src = newSrc;
            bannerImage.style.opacity = "1";
        },250);
    }

    drinkButtons.forEach(btn => {

        btn.addEventListener("click", function(){

            const imgSrc = this.dataset.img;

            changeImage(imgSrc);

            drinkButtons.forEach(b=>b.classList.remove("active"));
            this.classList.add("active");

        });

    });

});

document.addEventListener("DOMContentLoaded", () => {

    // Productos destacados - Ver más/menos
    const toggleBtn = document.getElementById("toggle-btn");
    const extraProductos = document.querySelectorAll(".producto.extra");
    let expanded = false;

    toggleBtn.addEventListener("click", () => {
        expanded = !expanded;
        
        extraProductos.forEach(p => {
            p.style.display = expanded ? "flex" : "none";
        });
        
        toggleBtn.textContent = expanded ? "Ver menos" : "Ver más";
    });
});

// script.js
document.addEventListener('DOMContentLoaded', function() {
    
  // 1. SCROLL SUAVE AL INICIO
  const inicioLinks = document.querySelectorAll('.inicio-link, #footer-logo-link');
  
  inicioLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  });

  // 2. MODALES PARA PRIVACY Y TÉRMINOS
  const privacyLink = document.getElementById('privacy-link');
  const terminosLink = document.getElementById('terminos-link');
  const privacyModal = document.getElementById('privacy-modal');
  const terminosModal = document.getElementById('terminos-modal');
  
  // Función para abrir modal
  function openModal(modal) {
    if (modal) {
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Prevenir scroll
    }
  }
  
  // Función para cerrar modal
  function closeModal(modal) {
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = ''; // Restaurar scroll
    }
  }
  
  // Abrir modales
  if (privacyLink) {
    privacyLink.addEventListener('click', function(e) {
      e.preventDefault();
      openModal(privacyModal);
    });
  }
  
  if (terminosLink) {
    terminosLink.addEventListener('click', function(e) {
      e.preventDefault();
      openModal(terminosModal);
    });
  }
  
  // Cerrar modales con botones de cierre
  document.querySelectorAll('.close-modal').forEach(button => {
    button.addEventListener('click', function() {
      const modalId = this.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      closeModal(modal);
    });
  });
  
  // Cerrar modales con botón "Aceptar"
  document.querySelectorAll('.accept-modal').forEach(button => {
    button.addEventListener('click', function() {
      const modalId = this.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      closeModal(modal);
      
      // Pequeña notificación visual (opcional)
      const toast = document.createElement('div');
      toast.textContent = '¡Preferencias guardadas!';
      toast.style.position = 'fixed';
      toast.style.bottom = '20px';
      toast.style.right = '20px';
      toast.style.backgroundColor = '#fe7f2d';
      toast.style.color = '#000';
      toast.style.padding = '12px 24px';
      toast.style.borderRadius = '8px';
      toast.style.fontWeight = 'bold';
      toast.style.zIndex = '2000';
      toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.remove();
      }, 3000);
    });
  });
  
  // Cerrar modal haciendo clic fuera del contenido
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal(this);
      }
    });
  });
  
  // 3. DETECTAR ENLACES ROTOS (opcional, para dar feedback)
  const navLinks = document.querySelectorAll('a[href^="http"]:not([href*="' + window.location.hostname + '"])');
  
  navLinks.forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
});