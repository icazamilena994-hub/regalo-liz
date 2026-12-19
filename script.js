(function () {
    const ICONOS_LLUVIA = ["🎈", "🖤", "💜", "⚡", "💀", "✨", "🥂", "💖", "🔮", "🦋", "🕯️", "🌙"];
    const MAX_ELEMENTOS = 110;

    function crearElementoLluvia(inicioEnMedio) {
        const actuales = document.querySelectorAll(".globo").length;
        if (actuales >= MAX_ELEMENTOS) return;

        const el = document.createElement("div");
        el.className = "globo";
        el.textContent = ICONOS_LLUVIA[Math.floor(Math.random() * ICONOS_LLUVIA.length)];
        el.style.left = Math.random() * 96 + "vw";
        el.style.fontSize = (16 + Math.random() * 20) + "px";

        const opacidad = (0.45 + Math.random() * 0.5).toFixed(2);
        const inicioVh = inicioEnMedio ? (2 + Math.random() * 94) : 104;
        const duracion = 5.5 + Math.random() * 6.5;

        el.style.setProperty("--opacidad", opacidad);
        el.style.setProperty("--inicio-y", inicioVh + "vh");
        el.style.animationDuration = duracion + "s";

        document.body.appendChild(el);
        setTimeout(() => el.remove(), (duracion + 0.5) * 1000);
    }

    function iniciarLluvia() {
        for (let i = 0; i < 85; i++) {
            setTimeout(() => crearElementoLluvia(true), i * 18);
        }
        setInterval(() => {
            crearElementoLluvia(false);
            if (Math.random() < 0.6) crearElementoLluvia(false);
        }, 140);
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

        // Respaldo por si el navegador bloqueó el primer intento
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
