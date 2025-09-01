// Datos para casos de estudio
const casosData = {
    1: {
        titulo: "Investigación con IA",
        tipo: "Ético",
        descripcion: "Un estudiante usa IA para analizar datos de su investigación y generar gráficos, pero escribe sus propias conclusiones.",
        analisis: `
            <h3>Análisis Ético: Investigación con IA</h3>
            <p><strong>¿Por qué es ético?</strong></p>
            <ul>
                <li>El estudiante mantiene el control intelectual del proceso</li>
                <li>La IA se usa como herramienta de análisis, no como reemplazo del pensamiento</li>
                <li>Las conclusiones son producto del razonamiento del estudiante</li>
                <li>Se puede citar el uso de la herramienta de manera transparente</li>
            </ul>
            <p><strong>Mejores prácticas:</strong></p>
            <ul>
                <li>Documentar el uso de la IA en la metodología</li>
                <li>Verificar la precisión de los análisis generados</li>
                <li>Mantener la interpretación personal de los resultados</li>
            </ul>
        `
    },
    2: {
        titulo: "Ensayo Completo",
        tipo: "No Ético",
        descripcion: "Un estudiante genera un ensayo completo con IA y lo presenta como su propio trabajo sin citar la herramienta.",
        analisis: `
            <h3>Análisis Ético: Ensayo Completo</h3>
            <p><strong>¿Por qué no es ético?</strong></p>
            <ul>
                <li>Constituye plagio académico</li>
                <li>No refleja el aprendizaje del estudiante</li>
                <li>Engaña sobre la autoría del trabajo</li>
                <li>Viola los principios de honestidad académica</li>
            </ul>
            <p><strong>Alternativas éticas:</strong></p>
            <ul>
                <li>Usar IA solo para generar ideas o estructura</li>
                <li>Escribir el contenido con palabras propias</li>
                <li>Citar apropiadamente el uso de herramientas de IA</li>
                <li>Mantener la voz y perspectiva personal</li>
            </ul>
        `
    },
    3: {
        titulo: "Corrección Gramatical",
        tipo: "Ético",
        descripcion: "Un estudiante usa IA para corregir errores gramaticales en su trabajo, manteniendo su contenido original.",
        analisis: `
            <h3>Análisis Ético: Corrección Gramatical</h3>
            <p><strong>¿Por qué es ético?</strong></p>
            <ul>
                <li>El contenido intelectual permanece intacto</li>
                <li>Mejora la presentación sin cambiar el significado</li>
                <li>Es similar a usar un corrector ortográfico tradicional</li>
                <li>Ayuda al estudiante a aprender de sus errores</li>
            </ul>
            <p><strong>Consideraciones:</strong></p>
            <ul>
                <li>Revisar que las correcciones mantengan el sentido original</li>
                <li>No usar IA para cambiar el estilo o tono del texto</li>
                <li>Considerar citar el uso de herramientas de corrección</li>
            </ul>
        `
    },
    4: {
        titulo: "Examen Online",
        tipo: "No Ético",
        descripcion: "Un estudiante usa IA durante un examen online para obtener respuestas automáticas a las preguntas.",
        analisis: `
            <h3>Análisis Ético: Examen Online</h3>
            <p><strong>¿Por qué no es ético?</strong></p>
            <ul>
                <li>Constituye hacer trampa en una evaluación</li>
                <li>No demuestra el conocimiento del estudiante</li>
                <li>Viola las reglas académicas de evaluación</li>
                <li>Puede resultar en sanciones disciplinarias</li>
            </ul>
            <p><strong>Consecuencias:</strong></p>
            <ul>
                <li>Pérdida de credibilidad académica</li>
                <li>Posible expulsión o suspensión</li>
                <li>No desarrollo de habilidades de pensamiento crítico</li>
                <li>Daño a la integridad del sistema educativo</li>
            </ul>
        `
    },
    5: {
        titulo: "Brainstorming",
        tipo: "Ético",
        descripcion: "Un estudiante usa IA para generar ideas para un proyecto, pero desarrolla y ejecuta el proyecto por su cuenta.",
        analisis: `
            <h3>Análisis Ético: Brainstorming</h3>
            <p><strong>¿Por qué es ético?</strong></p>
            <ul>
                <li>La IA actúa como catalizador de creatividad</li>
                <li>El estudiante mantiene el control del desarrollo</li>
                <li>Fomenta el pensamiento divergente</li>
                <li>Es una práctica común en entornos profesionales</li>
            </ul>
            <p><strong>Beneficios:</strong></p>
            <ul>
                <li>Expande las posibilidades de exploración</li>
                <li>Ayuda a superar bloqueos creativos</li>
                <li>Permite considerar perspectivas alternativas</li>
                <li>Mantiene la originalidad del trabajo final</li>
            </ul>
        `
    },
    6: {
        titulo: "Presentación Plagiada",
        tipo: "No Ético",
        descripcion: "Un estudiante genera una presentación completa con IA y no menciona el uso de la herramienta en su exposición.",
        analisis: `
            <h3>Análisis Ético: Presentación Plagiada</h3>
            <p><strong>¿Por qué no es ético?</strong></p>
            <ul>
                <li>Presenta trabajo ajeno como propio</li>
                <li>No demuestra comprensión del tema</li>
                <li>Engaña a la audiencia sobre la autoría</li>
                <li>Viola principios de transparencia académica</li>
            </ul>
            <p><strong>Uso ético alternativo:</strong></p>
            <ul>
                <li>Usar IA para generar estructura y puntos clave</li>
                <li>Desarrollar el contenido con palabras propias</li>
                <li>Mencionar el uso de IA en la presentación</li>
                <li>Mantener la voz y perspectiva personal</li>
            </ul>
        `
    }
};

// Datos adicionales para consejos
const consejosAdicionales = [
    {
        icono: "🌱",
        titulo: "Desarrolla pensamiento crítico",
        descripcion: "La IA puede proporcionar información, pero tú debes evaluar su relevancia, precisión y aplicabilidad a tu contexto específico."
    },
    {
        icono: "📊",
        titulo: "Usa IA para análisis de datos",
        descripcion: "Las herramientas de IA pueden ayudarte a procesar grandes cantidades de datos, pero siempre verifica los resultados y mantén tu interpretación personal."
    },
    {
        icono: "🎨",
        titulo: "Mantén tu creatividad",
        descripcion: "Usa la IA para inspirarte, pero asegúrate de que tu trabajo final refleje tu creatividad y estilo personal únicos."
    },
    {
        icono: "🤔",
        titulo: "Pregunta críticamente",
        descripcion: "No aceptes las respuestas de la IA sin cuestionarlas. Siempre pregunta '¿por qué?' y busca evidencia que respalde las afirmaciones."
    },
    {
        icono: "📚",
        titulo: "Complementa, no reemplaces",
        descripcion: "La IA debe complementar tu aprendizaje tradicional, no reemplazarlo. Mantén el hábito de leer, investigar y pensar por ti mismo."
    },
    {
        icono: "🔍",
        titulo: "Investiga las fuentes",
        descripcion: "Cuando la IA te proporcione información, siempre investiga las fuentes originales para verificar la exactitud y contexto."
    },
    {
        icono: "⚖️",
        titulo: "Considera las implicaciones éticas",
        descripcion: "Antes de usar IA, reflexiona sobre las implicaciones éticas de tu decisión y cómo puede afectar a otros."
    },
    {
        icono: "🎯",
        titulo: "Define objetivos claros",
        descripcion: "Establece objetivos específicos para el uso de IA y asegúrate de que cada herramienta te ayude a alcanzarlos de manera ética."
    },
    {
        icono: "🔄",
        titulo: "Itera y mejora",
        descripcion: "Usa la IA como punto de partida, pero siempre itera y mejora el contenido con tu propio análisis y reflexión."
    },
    {
        icono: "🌟",
        titulo: "Mantén tu voz única",
        descripcion: "La IA puede generar contenido, pero tu voz, perspectiva y experiencia personal son irreemplazables."
    },
    {
        icono: "🔐",
        titulo: "Protege la privacidad",
        descripcion: "Nunca compartas información personal o sensible con herramientas de IA sin verificar sus políticas de privacidad."
    },
    {
        icono: "📈",
        titulo: "Evalúa el progreso",
        descripcion: "Regularmente evalúa cómo el uso de IA está contribuyendo a tu aprendizaje y desarrollo académico."
    },
    {
        icono: "🤝",
        titulo: "Colabora responsablemente",
        descripcion: "Cuando uses IA en trabajos grupales, asegúrate de que todos los miembros estén informados y de acuerdo."
    },
    {
        icono: "🎓",
        titulo: "Aprende continuamente",
        descripcion: "Mantente actualizado sobre las nuevas herramientas de IA y sus implicaciones éticas en la educación."
    },
    {
        icono: "💡",
        titulo: "Innova éticamente",
        descripcion: "Usa la IA para innovar en tus proyectos, pero siempre mantén los principios éticos como base fundamental."
    }
];

// Variables globales
let consejosMostrados = 5;
let consejosVisibles = 5; // Contador de consejos actualmente visibles

// Funcionalidad para consejos éticos
function inicializarConsejos() {
    const botonMasConsejos = document.getElementById('showMoreTips');
    if (botonMasConsejos) {
        botonMasConsejos.addEventListener('click', mostrarMasConsejos);
    }
}

function mostrarMasConsejos() {
    const container = document.getElementById('tipsContainer');
    const boton = document.getElementById('showMoreTips');
    
    // Si hay más de 8 consejos visibles, eliminar el más antiguo
    if (consejosVisibles >= 8) {
        const primerConsejo = container.querySelector('.tip-card');
        if (primerConsejo) {
            // Animación de salida
            primerConsejo.style.transition = 'all 0.5s ease';
            primerConsejo.style.opacity = '0';
            primerConsejo.style.transform = 'translateX(-100px)';
            
            setTimeout(() => {
                container.removeChild(primerConsejo);
                consejosVisibles--;
            }, 500);
        }
    }
    
    // Agregar nuevo consejo
    if (consejosMostrados < consejosAdicionales.length) {
        const nuevoConsejo = consejosAdicionales[consejosMostrados];
        const consejoElement = document.createElement('div');
        consejoElement.className = 'tip-card';
        consejoElement.innerHTML = `
            <div class="tip-icon">${nuevoConsejo.icono}</div>
            <h3>${nuevoConsejo.titulo}</h3>
            <p>${nuevoConsejo.descripcion}</p>
        `;
        
        // Animación de entrada desde la derecha
        consejoElement.style.opacity = '0';
        consejoElement.style.transform = 'translateX(100px)';
        container.appendChild(consejoElement);
        
        setTimeout(() => {
            consejoElement.style.transition = 'all 0.5s ease';
            consejoElement.style.opacity = '1';
            consejoElement.style.transform = 'translateX(0)';
        }, 100);
        
        consejosMostrados++;
        consejosVisibles++;
        
        // Verificar si hay más consejos para mostrar después de agregar uno
        if (consejosMostrados >= consejosAdicionales.length) {
            boton.style.display = 'none';
        }
    }
}

// Funcionalidad para casos de estudio
function inicializarCasos() {
    const casos = document.querySelectorAll('.case-card');
    const modal = document.getElementById('caseModal');
    const modalContent = document.getElementById('modalContent');
    const closeBtn = document.querySelector('.close');
    
    casos.forEach(caso => {
        caso.addEventListener('click', function() {
            const caseId = this.getAttribute('data-case');
            const casoData = casosData[caseId];
            
            if (casoData) {
                modalContent.innerHTML = casoData.analisis;
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Cerrar modal
    if (closeBtn) {
        closeBtn.addEventListener('click', cerrarModal);
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            cerrarModal();
        }
    });
}

function cerrarModal() {
    const modal = document.getElementById('caseModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Funcionalidad para reflexiones
function inicializarReflexiones() {
    const formulario = document.getElementById('reflectionForm');
    const botonBorrar = document.getElementById('clearMessages');
    
    if (formulario) {
        formulario.addEventListener('submit', manejarEnvioFormulario);
    }
    
    if (botonBorrar) {
        botonBorrar.addEventListener('click', borrarMensajes);
    }
    
    // Cargar mensajes existentes
    cargarMensajes();
}

function validarFormulario() {
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    let esValido = true;
    
    // Limpiar mensajes de error previos
    limpiarErrores();
    
    // Validar nombre
    if (nombre === '') {
        mostrarError('nombreError', 'El nombre es requerido');
        esValido = false;
    } else if (nombre.length < 2) {
        mostrarError('nombreError', 'El nombre debe tener al menos 2 caracteres');
        esValido = false;
    }
    
    // Validar correo
    if (correo === '') {
        mostrarError('correoError', 'El correo es requerido');
        esValido = false;
    } else if (!validarEmail(correo)) {
        mostrarError('correoError', 'Ingrese un correo válido');
        esValido = false;
    }
    
    // Validar mensaje
    if (mensaje === '') {
        mostrarError('mensajeError', 'La reflexión es requerida');
        esValido = false;
    } else if (mensaje.length < 10) {
        mostrarError('mensajeError', 'La reflexión debe tener al menos 10 caracteres');
        esValido = false;
    }
    
    return esValido;
}

function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function mostrarError(elementId, mensaje) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = mensaje;
        errorElement.style.display = 'block';
    }
}

function limpiarErrores() {
    const errores = document.querySelectorAll('.error-message');
    errores.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
}

function manejarEnvioFormulario(event) {
    event.preventDefault();
    
    if (validarFormulario()) {
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        
        const reflexion = {
            nombre: nombre,
            correo: correo,
            mensaje: mensaje,
            fecha: new Date().toLocaleString('es-ES')
        };
        
        guardarReflexion(reflexion);
        mostrarConfirmacion();
        event.target.reset();
    }
}

function guardarReflexion(reflexion) {
    let reflexiones = JSON.parse(localStorage.getItem('reflexiones') || '[]');
    reflexiones.push(reflexion);
    localStorage.setItem('reflexiones', JSON.stringify(reflexiones));
    cargarMensajes();
}

function cargarMensajes() {
    const container = document.getElementById('messagesContainer');
    if (!container) return;
    
    const reflexiones = JSON.parse(localStorage.getItem('reflexiones') || '[]');
    
    if (reflexiones.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">No hay reflexiones compartidas aún. ¡Sé el primero en compartir!</p>';
        return;
    }
    
    container.innerHTML = reflexiones.map(reflexion => `
        <div class="message-item">
            <div class="message-header">
                <span class="message-author">${reflexion.nombre}</span>
                <span class="message-date">${reflexion.fecha}</span>
            </div>
            <div class="message-content">${reflexion.mensaje}</div>
        </div>
    `).join('');
}

function borrarMensajes() {
    if (confirm('¿Estás seguro de que quieres borrar todas las reflexiones? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('reflexiones');
        cargarMensajes();
    }
}

function mostrarConfirmacion() {
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Funcionalidad general
function inicializarNavegacion() {
    // Marcar página activa en navegación
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    inicializarNavegacion();
    inicializarConsejos();
    inicializarCasos();
    inicializarReflexiones();
    
    // Hacer disponible la función globalmente para el modal de confirmación
    window.closeConfirmationModal = closeConfirmationModal;
    
    console.log('Portal Ético de Uso de IA - Cargado correctamente');
});

// Funcionalidad adicional para mejorar la experiencia de usuario
function agregarAnimaciones() {
    // Animación de entrada para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que deben animarse
    const elementosAnimables = document.querySelectorAll('.tip-card, .case-card, .feature-card, .resource-card');
    elementosAnimables.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Llamar animaciones después de un pequeño delay
setTimeout(agregarAnimaciones, 100);
