const visor = document.getElementById('image');
const fotos = Array.from(document.querySelectorAll('.photo'));
const categoria = document.getElementById('categoria');
const tema = document.getElementById('tema');
const resultado = document.getElementById('resultado');
const ampliar = document.getElementById('ampliar');
let seleccion = null;

function upDate(boton) {
    const foto = boton.querySelector('img');
    visor.textContent = foto.alt;
    visor.style.backgroundImage = 'url("' + foto.src + '")';
    visor.classList.add('showing');
}

function unDo() {
    if (seleccion) {
        upDate(seleccion);
    } else {
        visor.style.backgroundImage = 'none';
        visor.textContent = 'Selecciona una fotografía para verla aquí.';
        visor.classList.remove('showing');
    }
}

function seleccionar(boton) {
    seleccion = boton;
    ampliar.disabled = !seleccion;
    fotos.forEach(foto => foto.setAttribute('aria-pressed', String(foto === boton)));
    unDo();
}

fotos.forEach(boton => {
    boton.addEventListener('mouseenter', () => upDate(boton));
    boton.addEventListener('mouseleave', unDo);
    boton.addEventListener('focus', () => upDate(boton));
    boton.addEventListener('blur', unDo);
    boton.addEventListener('click', () => seleccionar(boton));
    boton.addEventListener('keydown', evento => {
        const direcciones = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        if (!(evento.key in direcciones)) return;
        evento.preventDefault();
        const visibles = fotos.filter(foto => !foto.closest('figure').hidden);
        const actual = visibles.indexOf(boton);
        const siguiente = (actual + direcciones[evento.key] + visibles.length) % visibles.length;
        visibles[siguiente].focus();
    });
});

document.getElementById('restablecer').addEventListener('click', () => seleccionar(null));

categoria.addEventListener('change', () => {
    let cantidad = 0;
    fotos.forEach(boton => {
        const figura = boton.closest('figure');
        figura.hidden = categoria.value !== 'todos' && figura.dataset.categoria !== categoria.value;
        if (!figura.hidden) cantidad++;
    });
    if (seleccion && seleccion.closest('figure').hidden) seleccionar(null);
    resultado.textContent = cantidad + ' fotografías disponibles.';
});

tema.addEventListener('click', () => {
    const oscuro = document.documentElement.getAttribute('data-bs-theme') !== 'dark';
    document.documentElement.setAttribute('data-bs-theme', oscuro ? 'dark' : 'light');
    tema.setAttribute('aria-pressed', String(oscuro));
});

ampliar.addEventListener('click', () => {
    if (!seleccion) return;
    const foto = seleccion.querySelector('img');
    const modalImage = document.getElementById('modalImage');
    modalImage.src = foto.src;
    modalImage.alt = foto.alt;
    document.getElementById('modalTitle').textContent = foto.alt;
    if (window.bootstrap) {
        const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('photoModal'));
        modal.show();
    }
});

document.getElementById('photoModal').addEventListener('hidden.bs.modal', () => ampliar.focus());
