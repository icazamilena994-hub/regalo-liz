(function () {
    const ICONOS_LLUVIA = ["🎈", "🖤", "💜", "⚡", "💀", "✨", "🥂", "💖", "🔮", "🦋", "🕯️", "🌙"];
    const MAX_ELEMENTOS = 240;

    function crearElementoLluvia(inicioEnMedio) {
        const actuales = document.querySelectorAll(".globo").length;
        if (actuales >= MAX_ELEMENTOS) return;

        const el = document.createElement("div");
        el.className = "globo";
        el.textContent = ICONOS_LLUVIA[Math.floor(Math.random() * ICONOS_LLUVIA.length)];
        el.style.left = Math.random() * 97 + "vw";
        el.style.fontSize = (15 + Math.random() * 21) + "px";

        const opacidad = (0.5 + Math.random() * 0.45).toFixed(2);
        const inicioVh = inicioEnMedio ? (0 + Math.random() * 96) : 105;
        // Más rápido (antes 5.5s - 12s)
        const duracion = 2.4 + Math.random() * 3.1;

        el.style.setProperty("--opacidad", opacidad);
        el.style.setProperty("--inicio-y", inicioVh + "vh");
        el.style.animationDuration = duracion + "s";

        document.body.appendChild(el);
        setTimeout(() => el.remove(), (duracion + 0.4) * 1000);
    }

    function iniciarLluvia() {
        // Carga inicial fuerte desde el primer segundo
        for (let i = 0; i < 160; i++) {
            setTimeout(() => crearElementoLluvia(true), i * 6);
        }

        // Ráfagas rápidas continuas
        setInterval(() => {
            crearElementoLluvia(false);
            crearElementoLluvia(false);
            if (Math.random() < 0.85) crearElementoLluvia(false);
        }, 55);
    }

    function configurarMusica() {
        const audio = document.getElementById("musica-liz") || document.getElementById("mimusica");
        const btnMusica = document.getElementById("btn-musica");
        const btnAbrir = document.getElementById("btn-abrir");

        if (!audio) return;
        audio.volume = 0.7;

        function actualizarTexto() {
            if (btnMusica) {
                btnMusica.textContent = audio.paused ? "🔇 Música" : "🔊 Música";
            }
        }

        function reproducir() {
            audio.play().then(actualizarTexto).catch(actualizarTexto);
        }

        if (btnMusica) {
            btnMusica.addEventListener("click", () => {
                if (audio.paused) {
                    reproducir();
                } else {
                    audio.pause();
                    actualizarTexto();
                }
            });
        }

        if (btnAbrir) {
            btnAbrir.addEventListener("click", reproducir);
        }

        document.addEventListener("pointerdown", function primerToque() {
            if (audio.paused && audio.currentTime === 0) {
                reproducir();
            }
            document.removeEventListener("pointerdown", primerToque);
        }, { once: true });

        actualizarTexto();
    }

    document.addEventListener("DOMContentLoaded", () => {
        iniciarLluvia();
        configurarMusica();
    });
})();
