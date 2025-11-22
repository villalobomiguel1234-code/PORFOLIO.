// Función para ir a otra página
function irA(url) {
    window.location.href = url;
}

// Mostrar/ocultar botón "arriba" al hacer scroll
window.onscroll = function () {
    const topBtn = document.getElementById("topBtn");
    if(topBtn){
        topBtn.style.display = document.documentElement.scrollTop > 300 ? "block" : "none";
    }
};

// Función para volver arriba suavemente
document.getElementById("topBtn").onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
