let musicaFondo = null;

function crearGlobos() {
    const iconosGlobos = ['🎈', '🖤', '💜', '⚡', '💀', '✨', '🎈'];
    setInterval(() => {
        const globo = document.createElement('div');
        globo.classList.add('globo');
        globo.innerText = iconosGlobos[Math.floor(Math.random() * iconosGlobos.length)];
        globo.style.left = Math.random() * 95 + 'vw';
        globo.style.animationDuration = (Math.random() * 3 + 4) + 's';
        document.body.appendChild(globo);

        setTimeout(() => {
            globo.remove();
        }, 8000);
    }, 200);
}

function irAPantalla2() {
    // Reproduce el audio conectando con id="mimusica" que pusimos en el HTML
    const musica = document.getElementById('mimusica');
    if (musica) {
        musica.play().catch(error => console.log("Bloqueado:", error));
    }

    document.getElementById('pantalla1').classList.add('oculta');
    document.getElementById('pantalla2').classList.remove('oculta');
    lanzarConfeti();
}

function irAPantalla3() {
    document.getElementById('pantalla2').classList.add('oculta');
    document.getElementById('pantalla3').classList.remove('oculta');
    lanzarConfeti();
}

function irAPantalla4() {
    document.getElementById('pantalla3').classList.add('oculta');
    document.getElementById('pantalla4').classList.remove('oculta');
    lanzarConfeti();
}

function irAPantalla5() {
    document.getElementById('pantalla4').classList.add('oculta');
    document.getElementById('pantalla5').classList.remove('oculta');
    lanzarConfeti();
    setTimeout(lanzarConfeti, 500);
}

function lanzarConfeti() {
    const colores = ['#c77dff', '#7b2cbf', '#e0aaff', '#ff99c8', '#ffffff', '#240b36'];
    for (let i = 0; i < 80; i++) {
        const confeti = document.createElement('div');
        confeti.classList.add('confeti');
        confeti.style.left = Math.random() * 100 + 'vw';
        confeti.style.top = -10 + 'px';
        confeti.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
        confeti.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        document.body.appendChild(confeti);

        setTimeout(() => {
            confeti.remove();
        }, 3500);
    }
}

window.onload = crearGlobos;