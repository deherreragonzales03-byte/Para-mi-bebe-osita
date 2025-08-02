document.addEventListener('DOMContentLoaded', () => {

    // --- Configuración de frases y fotos flotantes ---
    const phrases = [
        "Te Amo ❤️",
        "My love💞",
        "Eres preciosa💘",
        "Me encantas🥰",
        "Amor de mi vida💗",
        "Mi cielo😍",
        "Juntos por siempre 💗✨",
        "Mi persona favorita ❤️🥰",
        "Gracias por existir 💖"
    ];

    // IMPORTANTE: Reemplaza estos nombres con los nombres exactos de tus archivos de fotos
    // Asegúrate de que las fotos estén en la misma carpeta que los demás archivos
    const imageNames = [
        'IMG_20250120_120449.jpg', // Ejemplo: reemplaza con el nombre de tu primera foto
        'IMG_20250120_120602.jpg', // Ejemplo: reemplaza con el nombre de tu segunda foto
        'IMG-20250304-WA0043.jpg',  // Ejemplo: reemplaza con el nombre de tu tercera foto
        // Puedes añadir más fotos aquí: 'novia4.png', 'novia5.jpg', etc.
        'IMG-20250304-WA0044.jpg', //Ejemplo: reemplaza con el nombre de tu cuarta foto 
        'IMG-20250304-WA0050.jpg', //Ejemplo: reemplaza con el nombre de tu quinta foto
        'IMG-20250317-WA0016.jpg', //Ejemplo: reemplaza con el nombre de tu quinta fotos
        'IMG-20250317-WA0024.jpg', //Ejemplo: reemplaza con el nombre de tu quinta fotos
        'IMG-20250325-WA0119.jpg', //Ejemplo: reemplaza con el nombre de tu quinta fotos
        'IMG-20250604-WA0040.jpg', //Ejemplo: reemplaza con el nombre de tu quinta fotos
        'IMG-20250720-WA0174.jpg', //Ejemplo: reemplaza con el nombre de tu quinta foto
    ];

    const floatingElementsContainer = document.getElementById('floating-elements-container');

    function createFloatingElement() {
        // Decide aleatoriamente si crear una frase o una imagen
        const isImage = Math.random() < 0.5 && imageNames.length > 0; // 50% de probabilidad de ser imagen si hay imágenes

        let element;
        if (isImage) {
            element = document.createElement('img');
            element.className = 'floating-image';
            const imageUrl = imageNames[Math.floor(Math.random() * imageNames.length)];
            element.src = imageUrl;
            element.alt = "Foto de mi amor"; // Texto alternativo para accesibilidad
        } else {
            element = document.createElement('div');
            element.className = 'floating-text';
            element.textContent = phrases[Math.floor(Math.random() * phrases.length)];
        }
        
        // Posición inicial aleatoria en la pantalla
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        
        element.style.left = `${startX}px`;
        element.style.top = `${startY}px`;
        
        // Define el punto final y la rotación aleatoria para la animación CSS
        const endX = (Math.random() - 0.5) * window.innerWidth * 2;
        const endY = (Math.random() - 0.5) * window.innerHeight * 2;
        const rotation = (Math.random() - 0.5) * 360;

        // Establece variables CSS para que la animación pueda usarlas
        element.style.setProperty('--x', `${endX}px`);
        element.style.setProperty('--y', `${endY}px`);
        element.style.setProperty('--r', `${rotation}deg`);

        floatingElementsContainer.appendChild(element); // Añade el elemento al contenedor

        // Elimina el elemento después de 20 segundos para que no se acumulen
        setTimeout(() => {
            element.remove();
        }, 20000); 
    }

    // Crea un nuevo elemento flotante (frase o imagen) cada 2 segundos
    setInterval(createFloatingElement, 2000);

    // --- Configuración del efecto de lluvia ---
    const canvas = document.getElementById('rain-canvas');
    const ctx = canvas.getContext('2d');

    let drops = []; // Array para almacenar las gotas de lluvia
    const maxDrops = 100; // Número máximo de gotas en pantalla
    const dropSpeed = 5; // Velocidad de caída de las gotas
    const dropLength = 20; // Longitud de las gotas

    // Ajusta el tamaño del lienzo al tamaño de la ventana
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Crea una nueva gota de lluvia
    function createDrop() {
        return {
            x: Math.random() * canvas.width, // Posición X aleatoria
            y: Math.random() * canvas.height - dropLength, // Posición Y inicial (arriba de la pantalla)
            speed: dropSpeed + Math.random() * 2, // Velocidad ligeramente aleatoria
            length: dropLength + Math.random() * 5 // Longitud ligeramente aleatoria
        };
    }

    // Inicializa las gotas de lluvia
    function initDrops() {
        drops = [];
        for (let i = 0; i < maxDrops; i++) {
            drops.push(createDrop());
        }
    }

    // Dibuja las gotas de lluvia en el lienzo
    function drawRain() {
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpia el lienzo

        ctx.strokeStyle = 'rgba(174,194,224,0.6)'; // Color de las gotas (azul claro, semitransparente)
        ctx.lineWidth = 1.5; // Grosor de las gotas
        ctx.lineCap = 'round'; // Extremos redondeados

        drops.forEach(drop => {
            ctx.beginPath();
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x, drop.y + drop.length);
            ctx.stroke();
        });
    }

    // Actualiza la posición de las gotas
    function updateRain() {
        for (let i = 0; i < drops.length; i++) {
            drops[i].y += drops[i].speed; // Mueve la gota hacia abajo

            // Si la gota sale de la pantalla, la reinicia en la parte superior
            if (drops[i].y > canvas.height) {
                drops[i] = createDrop();
                drops[i].y = 0 - drops[i].length; // La reinicia en la parte superior
            }
        }
    }

    // Bucle principal de la animación de lluvia
    function animateRain() {
        updateRain();
        drawRain();
        requestAnimationFrame(animateRain); // Llama a la función de nuevo en el siguiente fotograma
    }

    // Event listeners
    window.addEventListener('resize', resizeCanvas); // Ajusta el lienzo si se cambia el tamaño de la ventana
    resizeCanvas(); // Llama una vez al inicio para establecer el tamaño inicial
    initDrops(); // Inicializa las gotas
    animateRain(); // Inicia la animación de lluvia

});