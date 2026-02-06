/**
 * LÓGICA DE TRIVIA INTERACTIVA PARA JUAN PABLO DUARTE
 */

const questions = [
    {
        q: "¿En qué fecha nació Juan Pablo Duarte?",
        options: ["27 de febrero de 1844", "26 de enero de 1813", "16 de julio de 1838"],
        correct: 1
    },
    {
        q: "¿Cuál era el lema de la sociedad secreta La Trinitaria?",
        options: ["Libertad o Muerte", "Paz y Progreso", "Dios, Patria y Libertad"],
        correct: 2
    },
    {
        q: "¿A qué edad realizó su primer viaje a Europa?",
        options: ["15 años", "20 años", "18 años"],
        correct: 0
    },
    {
        q: "¿En qué país vivió la mayor parte de su exilio y falleció?",
        options: ["España", "Venezuela", "Haití"],
        correct: 1
    },
    {
        q: "¿Cómo se llamaba su padre?",
        options: ["Juan José Duarte", "Francisco del Rosario", "Matías Mella"],
        correct: 0
    },
    {
        q: "¿En qué año se fundó La Trinitaria?",
        options: ["1838", "1844", "1813"],
        correct: 0
    },
    {
        q: "¿Quiénes acompañan a Duarte como Padres de la Patria?",
        options: ["Luperón y Caamaño", "Sánchez y Mella", "Báez y Santana"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('question-area')) {
        loadQuestion();
    }
    
    // Animación simple para el menú
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('mouseover', () => {
            link.classList.add('animate__animated', 'animate__pulse');
        });
        link.addEventListener('mouseleave', () => {
            link.classList.remove('animate__animated', 'animate__pulse');
        });
    });
});

function loadQuestion() {
    const qText = document.getElementById('question-text');
    const optionsGrid = document.getElementById('options-container');
    const progressBar = document.getElementById('progress-bar');
    
    const currentQuestion = questions[currentQuestionIndex];
    
    // Limpiar contenido previo
    optionsGrid.innerHTML = '';
    
    // Actualizar pregunta con animación
    qText.innerText = currentQuestion.q;
    
    // Actualizar progreso
    const progress = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    // Crear botones de opciones
    currentQuestion.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = 'option-btn animate__animated animate__fadeInUp';
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.onclick = () => selectOption(index);
        optionsGrid.appendChild(btn);
    });
}

function selectOption(index) {
    const correct = questions[currentQuestionIndex].correct;
    const box = document.getElementById('quiz-box');

    if (index === correct) {
        score++;
        box.style.border = "3px solid #2ecc71"; // Verde éxito
    } else {
        box.style.border = "3px solid #e74c3c"; // Rojo fallo
    }

    setTimeout(() => {
        box.style.border = "none";
        currentQuestionIndex++;
        
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 600);
}

function showResults() {
    document.getElementById('question-area').classList.add('hide');
    document.getElementById('progress-bar').style.width = "100%";
    
    const resArea = document.getElementById('result-area');
    resArea.classList.remove('hide');
    
    const title = document.getElementById('result-title');
    const scoreText = document.getElementById('result-score');

    if (score >= (questions.length / 2)) {
        title.innerText = "¡Excelente Patriota!";
        title.style.color = "#2ecc71";
    } else {
        title.innerText = "Sigue estudiando su historia";
        title.style.color = "#e74c3c";
    }

    scoreText.innerText = `Has obtenido ${score} de ${questions.length} puntos.`;
}