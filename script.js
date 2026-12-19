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
            background: rgba(20, 10, 35, 0.92);
            border: 2px solid #9d4edd;
            padding: 28px 24px;
            border-radius: 20px;
            box-shadow: 0 10px 35px rgba(157, 78, 221, 0.35);
            max-width: 550px;
            width: 88%;
            margin: auto 20px;
            max-height: 86vh;
            overflow-y: auto;
            z-index: 10;
            position: relative;
        }
        .globo {
            position: fixed;
            top: 0;
            left: 0;
            font-size: 34px;
            line-height: 1;
            pointer-events: none;
            animation: subirDesdeVista linear forwards;
            z-index: 5;
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.25);
        }
        @keyframes subirDesdeVista {
            0% {
                transform: translateY(var(--inicio-y, 90vh)) rotate(0deg);
                opacity: 0;
            }
            12% {
                opacity: var(--opacidad, 0.95);
            }
            100% {
                transform: translateY(-15vh) rotate(240deg);
                opacity: 0;
            }
        }
