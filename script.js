<style>
    body {
        margin: 0;
        padding: 16px 0;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background: linear-gradient(135deg, #1a0b2e 0%, #431259 50%, #240046 100%);
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        overflow-x: hidden;
        overflow-y: auto;
        text-align: center;
        color: #f3e8ff;
    }

    .pantalla {
        background: rgba(20, 10, 35, 0.94);
        border: 2px solid #9d4edd;
        padding: 24px 22px;
        border-radius: 20px;
        box-shadow: 0 10px 35px rgba(157, 78, 221, 0.35);
        max-width: 560px;
        width: 90%;
        margin: 24px auto;
        max-height: 82vh;
        overflow-y: auto;
        z-index: 10;
        position: relative;
        display: flex;
        flex-direction: column;
        -webkit-overflow-scrolling: touch;
    }

    .pantalla::-webkit-scrollbar {
        width: 8px;
    }

    .pantalla::-webkit-scrollbar-thumb {
        background: #9d4edd;
        border-radius: 10px;
    }

    .oculta {
        display: none !important;
    }

    h1, h2 {
        color: #c77dff;
        margin-top: 0;
        text-shadow: 0 0 10px rgba(199, 125, 255, 0.4);
    }

    p {
        font-size: 16px;
        line-height: 1.65;
        margin-bottom: 16px;
        text-align: left;
        color: #e0aaff;
    }

    .texto-centrado {
        text-align: center;
    }

    button, .boton-enlace, .boton-sorpresa {
        background-color: #7b2cbf;
        color: white;
        border: 1px solid #c77dff;
        padding: 14px 28px;
        font-size: 16px;
        font-weight: bold;
        border-radius: 30px;
        cursor: pointer;
        text-decoration: none;
        display: inline-block;
        margin-top: 15px;
        transition: transform 0.2s, background-color 0.2s, box-shadow 0.2s;
        box-shadow: 0 4px 15px rgba(157, 78, 221, 0.4);
    }

    button:hover, .boton-enlace:hover, .boton-sorpresa:hover {
        background-color: #9d4edd;
        transform: scale(1.04);
        box-shadow: 0 6px 20px rgba(199, 125, 255, 0.6);
    }

    .boton-bonus {
        background-color: #5a189a;
        border-color: #e0aaff;
    }

    .botones-container {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-top: 20px;
    }

    .btn-musica {
        position: fixed;
        top: 16px;
        right: 16px;
        margin-top: 0;
        padding: 9px 14px;
        font-size: 13px;
        z-index: 50;
        background-color: rgba(36, 0, 70, 0.85);
    }

    .globo {
        position: fixed;
        bottom: -60px;
        font-size: 32px;
        line-height: 1;
        pointer-events: none;
        animation: subirGlobo linear forwards;
        z-index: 5;
        will-change: transform, opacity;
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.25);
    }

    .confeti-extra {
        position: fixed;
        bottom: -50px;
        font-size: 26px;
        pointer-events: none;
        animation: subir linear forwards;
        z-index: 10000;
    }

    @keyframes subirGlobo {
        0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
            opacity: 0;
        }
        15% {
            opacity: 0.95;
        }
        100% {
            transform: translate3d(0, -115vh, 0) rotate(220deg);
            opacity: 0;
        }
    }

    @keyframes subir {
        to {
            transform: translateY(-110vh) rotate(240deg);
            opacity: 0;
        }
    }

    .bonus-overlay {
        position: fixed;
        inset: 0;
        background: rgba(10, 5, 22, 0.78);
        backdrop-filter: blur(6px);
        display: none;
        justify-content: center;
        align-items: center;
        padding: 20px;
        z-index: 9999;
    }

    .bonus-overlay.activa {
        display: flex;
    }

    .bonus-card {
        background: rgba(20, 10, 35, 0.96);
        border: 2px solid #9d4edd;
        border-radius: 20px;
        padding: 30px 24px;
        max-width: 420px;
        width: 90%;
        box-shadow: 0 12px 40px rgba(157, 78, 221, 0.45);
        text-align: center;
    }

    .bonus-card p {
        text-align: center;
    }

    @media (max-width: 600px) {
        .pantalla {
            width: 92%;
            padding: 20px 18px;
            max-height: 84vh;
        }

        p {
            font-size: 15px;
        }
    }
</style>
