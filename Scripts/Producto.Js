// LISTAS: cada lista reemplaza el contenido de #item-grid cuando se pulsa su botón

const fila1 = [
    { titulo: "Cappuccino", precio: "$20.80", img: "Img/Cafe-1.png", link: "articulo1.html" },
    { titulo: "Filtrado", precio: "$15.90", img: "Img/Cafe-2.png", link: "articulo2.html" },
    { titulo: "Macchiato", precio: "$25.40", img: "Img/Cafe-3.png", link: "articulo3.html" },
    { titulo: "Americano", precio: "$20.10", img: "Img/Cafe-4.png", link: "articulo4.html" },
    { titulo: "Espresso", precio: "$29.60", img: "Img/Cafe-5.png", link: "articulo5.html" },
    { titulo: "Turco", precio: "$24.50", img: "Img/Cafe-6.png", link: "articulo6.html" }
];


const fila2 = [
    { titulo: "Submarino", precio: "$35.50", img: "Img/Bebida-1.png", link: "#" },
    { titulo: "Frappé Oreo", precio: "$40.20", img: "Img/Bebida-2.png", link: "#" },
    { titulo: "Lic. Frutilla", precio: "$35.80", img: "Img/Bebida-3.png", link: "#" },
    { titulo: "Lic. Vainilla", precio: "$35.80", img: "Img/Bebida-4.png", link: "#" },
    { titulo: "Lic. Avellana", precio: "$40.00", img: "Img/Bebida-5.png", link: "#" },
    { titulo: "Lic. Dulc. Leche", precio: "$45.10", img: "Img/Bebida-6.png", link: "#" }
];


const fila3 = [
    { titulo: "Cupcake", precio: "$45.50", img: "Img/Acompañamiento-1.png", link: "#" },
    { titulo: "Tart. Frutilla", precio: "$49.20", img: "Img/Acompañamiento-2.png", link: "#" },
    { titulo: "Galletas", precio: "$30.80", img: "Img/Acompañamiento-3.png", link: "#" },
    { titulo: "Bizcochos", precio: "$35.00", img: "Img/Acompañamiento-4.png", link: "#" },
    { titulo: "Donnas", precio: "$35.60", img: "Img/Acompañamiento-5.png", link: "#" },
    { titulo: "Brownies", precio: "$50.50", img: "Img/Acompañamiento-6.png", link: "#" }
];


// Función para imprimir una lista dentro de item-grid
function renderLista(lista) {
    const grid = document.getElementById("item-grid");
    grid.innerHTML = "";

    lista.forEach(item => {
        const html = `
            <a class="item-card" href="${item.link}">
                <h3>${item.titulo}</h3>
                <img src="${item.img}" alt="${item.titulo}">
                <p>${item.precio}</p>
            </a>
        `;
        grid.innerHTML += html;
    });
}


// Botones
const btn1 = document.getElementById("btn-fila1");
const btn2 = document.getElementById("btn-fila2");
const btn3 = document.getElementById("btn-fila3");

// Activar/Desactivar botón + cambiar lista
function activar(fila) {
    [btn1, btn2, btn3].forEach(b => b.classList.remove("activo"));

    if (fila === 1) {
        btn1.classList.add("activo");
        renderLista(fila1);
    }
    if (fila === 2) {
        btn2.classList.add("activo");
        renderLista(fila2);
    }
    if (fila === 3) {
        btn3.classList.add("activo");
        renderLista(fila3);
    }
}

// Eventos
btn1.addEventListener("click", () => activar(1));
btn2.addEventListener("click", () => activar(2));
btn3.addEventListener("click", () => activar(3));

// Inicial: activar fila1 si deseas
activar(1);

// Productos destacados - Ver más/menos
    const toggleBtn = document.getElementById("toggle-btn");
    const extraProductos = document.querySelectorAll(".producto.extra");
    let expanded = false;

    toggleBtn.addEventListener("click", () => {
        expanded = !expanded;
        
        extraProductos.forEach(p => {
            p.style.display = expanded ? "flex" : "none";
        });
        
        toggleBtn.textContent = expanded ? "Cerrar el menu" : "Ver menu completo";
    });

    //

     const items = document.querySelectorAll(".collage-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));

  // MODALES FOOTER

const privacyLink = document.getElementById("privacy-link");
const terminosLink = document.getElementById("terminos-link");

const privacyModal = document.getElementById("privacy-modal");
const terminosModal = document.getElementById("terminos-modal");

const closeButtons = document.querySelectorAll(".close-modal");
const acceptButtons = document.querySelectorAll(".accept-modal");

if (privacyLink) {
    privacyLink.addEventListener("click", (e) => {
        e.preventDefault();
        privacyModal.style.display = "flex";
    });
}

if (terminosLink) {
    terminosLink.addEventListener("click", (e) => {
        e.preventDefault();
        terminosModal.style.display = "flex";
    });
}

// cerrar modales
closeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const modal = btn.dataset.modal;
        document.getElementById(modal).style.display = "none";
    });
});

acceptButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const modal = btn.dataset.modal;
        document.getElementById(modal).style.display = "none";
    });
});

// cerrar si se hace click afuera
window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
        e.target.style.display = "none";
    }
});