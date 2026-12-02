
function cambiarIdioma(idioma) {

    const textos = document.querySelectorAll("[data-es]");

    textos.forEach(elemento => {
        elemento.textContent = elemento.dataset[idioma];
    });

    document.documentElement.lang = idioma;

    localStorage.setItem("idioma", idioma);
}

// Recuperar idioma guardado
const idiomaGuardado = localStorage.getItem("idioma");

if (idiomaGuardado) {
    cambiarIdioma(idiomaGuardado);
}
