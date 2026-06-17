// --- BASE DE DATOS DE TUS JUEGOS ---
const listadoJuegos = [
    {
        titulo: "FlashCard Tablas de Multiplicar",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 1: Aprendete las tablas de multiplicar",
        url: "flascard-tablas.netlify.app"
    },
    {
        titulo: "En serio, sabes sumar",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 1: Practica sumas y restas con enteros",
        url: "fc-enteros.netlify.app "
    },
    {
        titulo: "Multiplicacion y potencias",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 1: Aprendete las tablas de multiplicar",
        url: "flash-prekinder2.netlify.app"
    }, 

   {
        titulo: "crucigrama numerico basico",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 1: hay dos nuemros mal ubicados",
        url: "cuadro-numero-intruso.netlify.app"
    },
    {
        titulo: "crucigrama numerico",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 1: completa con numeros del 1 al 9",
        url: " crucigrama-numerico.netlify.app  "
    },
    {
        titulo: "Evaluación de Jerarquias de operaciones",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 2: Comprueba tu conocimiento",
        url: "https://semanadosjerarquiasreales.netlify.app/"
    },


    {
        titulo: "Suite Numeros Racionales",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 5: Aprende operaciones con racionales",
        url: "https://hefaro.github.io/suite_racionales-operaciones/ "
    },
//4
    {
        titulo: "Suite racionales 2",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 5: mas racionales",
        url: "https://racionales-basico-medio-avanzado.netlify.app/"
    },
    {
        titulo: "Generador de Preguntas con fraccionarios",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 7: Aprende fraccionarios",
        url: "Lanzador de Números Fraccionarios      "
    },
//5
    {
        titulo: "Cartas Potencias y Radicacion",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 7: Proporciones, Potencias y Radicacion",
        url: "https://flash-card-parejas-suite.netlify.app/"
    },
    {
        titulo: "Flash-Card Potencias",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 5:  Aprende  potencias ",
        url: "suite-flashcard-potencias-3niveles.netlify.app "
    },
//6
    {
        titulo: "Concentrese Potencias y Radicacion",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 7: Potencias y Radicacion",
        url: "memorama-radicales-potencias.netlify.app"
    },
    {
        titulo: "Flash-Card Potencias",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 5:  Aprende  potencias ",
        url: "suite-flashcard-potencias-3niveles.netlify.app "
    },
//7
    {
        titulo: "Notacion cientifica",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 7: Atraviesa si puedes",
        url: "atraviesa-notacion-cientifica.netlify.app"
    },
    {
        titulo: "Intervalos",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 9:  Intervalos ",
        url: "algebra-intervalos-1.netlify.app"
    },

//8
    {
        titulo: "Monomios1",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 7: operaciones con Monomios",
        url: "https://hefaro.github.io/monomios-operaciones/"
    },
    {
        titulo: "Monomios 2",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 12:  QQ Ser Millonario ",
        url: "qqsm-monomios.netlify.app"
    },
//9
    {
        titulo: "Monomio 3",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 12: Triqui",
        url: "https://hefaro.github.io/tic-tac-toe-monomios/"
    },
    {
        titulo: "Polinomios tipos",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 14:  Tipos de polinomios ",
        url: " https://hefaro.github.io/polinomios-tipos-basico/"
    },

    {
        titulo: "Polinomios con areas",
        categoria: "geometria",
        categoriaTexto: "Geometría",
        descripcion: "Semana 16: Areas y perimetros ",
        url: "https://hefaro.github.io/polinomios-suma-bloques/"
    },
    {
        titulo: "Monomios tic tac toe",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 16:  triqui ",
        url: "https://hefaro.github.io/tic-tac-toe-monomios2/ "
    },

    {
        titulo: "trinomios tic tac toe",
        categoria: "geometria",
        categoriaTexto: "Geometría",
        descripcion: "Semana 16: triqui ",
        url: "https://hefaro.github.io/tic-tac-toe-trinomios/ "
    },
    {
        titulo: "Polinomios areas y perimetros",
        categoria: "matematicas",
        categoriaTexto: "Matemáticas",
        descripcion: "Semana 17:  Multiplicacion de polinomios ",
        url: "https://hefaro.github.io/Polinomios-area-perimetro/  "
    },

    {
        titulo: "trinomios tic tac toe",
        categoria: "geometria",
        categoriaTexto: "Geometría",
        descripcion: "Semana 16: triqui ",
        url: "https://hefaro.github.io/tic-tac-toe-trinomios/ "
    },


    {
        titulo: "Solidos en revolucion",
        categoria: "geometria",
        categoriaTexto: "Geometría",
        descripcion: "Semana 19: Poliedros circulares",
        url: "https://hefaro.github.io/solidos-revolucion-1/ "
    },

//Estadistica
    {
        titulo: "suite-tendencia-central",
        categoria: "estadistica",
        categoriaTexto: "Estadística",
        descripcion: "Semana5: suite-tendencia-central",
        url: "suite-tendencia-central-3niveles.netlify.app"
    },
    {
        titulo: "Cajas y Bigotes",
        categoria: "estadistica",
        categoriaTexto: "Estadística",
        descripcion: "Semana 7: Graficas de cajas y bigotes",
        url: "https://hefaro.github.io/Calculadora-cajas-bigotes/ "
    },
    {
        titulo: "Calcualdora de estadistica",
        categoria: "estadistica",
        categoriaTexto: "Estadística",
        descripcion: "Tendencia central y dispersión",
        url: " https://hefaro.github.io/CalcEstadistica/"
    },
    {
        titulo: "Unidad de Inteligencia Financiera",
        categoria: "estadistica",
        categoriaTexto: "Estadística",
        descripcion: "Analiza tasas de interés ocultas, detecta anomalías en datos de créditos y resuelve el caso como un verdadero investigador.",
        url: "./juegos/unidad-inteligencia/index.html"
    }
];

// Función para pintar las tarjetas en la página
function cargarJuegos(categoriaFiltro = 'todos') {
    const contenedor = document.getElementById('contenedor-juegos');
    contenedor.innerHTML = ''; 

    listadoJuegos.forEach(juego => {
        if (categoriaFiltro !== 'todos' && juego.categoria !== categoriaFiltro) {
            return;
        }

        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-juego';
        tarjeta.innerHTML = `
            <div class="tarjeta-header">
                <span class="badge">${juego.categoriaTexto}</span>
            </div>
            <div class="tarjeta-body">
                <h3>${juego.titulo}</h3>
                <p>${juego.descripcion}</p>
                <a href="${juego.url}" target="_blank" class="btn-jugar">Iniciar Misión</a>
            </div>
        `;
        contenedor.appendChild(tarjeta);
    });
}

// Asignar eventos de clic a los botones de filtro
document.getElementById('btn-todos').addEventListener('click', (e) => activarFiltro(e, 'todos'));
document.getElementById('btn-matematicas').addEventListener('click', (e) => activarFiltro(e, 'matematicas'));
document.getElementById('btn-geometria').addEventListener('click', (e) => activarFiltro(e, 'geometria'));
document.getElementById('btn-estadistica').addEventListener('click', (e) => activarFiltro(e, 'estadistica'));

function activarFiltro(evento, categoria) {
    cargarJuegos(categoria);
    const botones = document.querySelectorAll('.btn-filtro');
    botones.forEach(btn => btn.classList.remove('activo'));
    evento.target.classList.add('activo');
}

// Carga inicial al abrir el sitio
document.addEventListener('DOMContentLoaded', () => {
    cargarJuegos('todos');
    
    // REGISTRO DEL SERVICE WORKER DE LA PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('PWA: Service Worker activo y registrado.'))
            .catch(err => console.log('Error registrando el Service Worker:', err));
    }
});