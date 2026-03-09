document.addEventListener("DOMContentLoaded", () => {
    
    // Mostrar/ocultar contraseña
    const verPasswordBtn = document.querySelector('.ver-password');
    const passwordInput = document.getElementById('password');
    
    if (verPasswordBtn && passwordInput) {
        verPasswordBtn.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
        });
    }
    
    // Validación del formulario
    const form = document.querySelector('.registro-form-original');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const password = document.getElementById('password').value;
            const terminos = document.querySelector('input[name="terminos"]').checked;
            
            if (password.length < 8) {
                alert('La contraseña debe tener al menos 8 caracteres');
                return;
            }
            
            if (!terminos) {
                alert('Debes aceptar los términos y condiciones');
                return;
            }
            
            alert('¡Registro exitoso! ☕');
            window.location.href = 'index.html';
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. MOSTRAR/OCULTAR CONTRASEÑA
    const verPasswordBtn = document.querySelector('.ver-password');
    if (verPasswordBtn) {
        verPasswordBtn.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Cambiar icono
            this.innerHTML = type === 'password' 
                ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fe7f2d"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fe7f2d"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
        });
    }
    
    // 2. MODAL DE TÉRMINOS
    const terminosLink = document.getElementById('terminos-link-registro');
    const terminosModal = document.getElementById('terminos-modal-registro');
    
    function openModal(modal) {
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeModal(modal) {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
    
    // Abrir modal desde el link "términos"
    if (terminosLink) {
        terminosLink.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(terminosModal);
        });
    }
    
    // Cerrar modal con botones
    document.querySelectorAll('.close-modal-registro').forEach(button => {
        button.addEventListener('click', function() {
            closeModal(terminosModal);
        });
    });
    
    // Cerrar modal con botón Aceptar
    document.querySelectorAll('.accept-modal-registro').forEach(button => {
        button.addEventListener('click', function() {
            closeModal(terminosModal);
            
            // Marcar automáticamente el checkbox de términos
            const terminosCheckbox = document.querySelector('input[name="terminos"]');
            if (terminosCheckbox) {
                terminosCheckbox.checked = true;
            }
            
            // Mostrar notificación
            const toast = document.createElement('div');
            toast.textContent = '✓ Términos aceptados';
            toast.style.position = 'fixed';
            toast.style.bottom = '20px';
            toast.style.right = '20px';
            toast.style.backgroundColor = '#fe7f2d';
            toast.style.color = '#000';
            toast.style.padding = '10px 20px';
            toast.style.borderRadius = '50px';
            toast.style.fontWeight = 'bold';
            toast.style.zIndex = '2000';
            toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.remove();
            }, 2000);
        });
    });
    
    // Cerrar modal haciendo clic fuera
    if (terminosModal) {
        terminosModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
    }
    
    // 3. VALIDACIÓN DEL FORMULARIO
    const form = document.querySelector('.registro-form-original');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const password = document.getElementById('password').value;
            const confirmPassword = document.querySelector('input[placeholder="Confirmar contraseña"]').value;
            const terminosCheckbox = document.querySelector('input[name="terminos"]');
            
            if (password !== confirmPassword) {
                alert('❌ Las contraseñas no coinciden');
                return;
            }
            
            if (!terminosCheckbox.checked) {
                alert('❌ Debes aceptar los términos y condiciones');
                return;
            }
            
            alert('✅ ¡Registro exitoso! Bienvenido a Coffee Rave');
            // Aquí iría el envío real del formulario
            // this.submit();
        });
    }
});