// ==========================================
// SISTEMA DE MODALES (CONFIRMACIÓN E INFO)
// ==========================================
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalConfirmBtn = document.getElementById('modalConfirmBtn');
const modalCancelBtn = document.getElementById('modalCancelBtn');

let onConfirmCallback = null;

function showInfoModal(title, message) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalCancelBtn.classList.add('hidden');
    onConfirmCallback = null;
    modalOverlay.classList.remove('hidden');
}

function showConfirmDialog(title, message, callback) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalCancelBtn.classList.remove('hidden');
    onConfirmCallback = callback;
    modalOverlay.classList.remove('hidden');
}

modalConfirmBtn.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
    if (typeof onConfirmCallback === 'function') {
        const cb = onConfirmCallback;
        onConfirmCallback = null;
        cb();
    }
});

modalCancelBtn.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
    onConfirmCallback = null;
});

// ==========================================
// NAVEGACIÓN ENTRE INICIO Y REGISTRO PARCELA
// ==========================================
const vistaInicio = document.getElementById('vistaInicio');
const vistaRegistro = document.getElementById('vistaRegistro');
const navInicio = document.getElementById('navInicio');
const navRegistro = document.getElementById('navRegistro');
const btnVolverInicio = document.getElementById('btnVolverInicio');

function irAInicio(e) {
    if (e) e.preventDefault();
    vistaRegistro.classList.add('hidden');
    vistaInicio.classList.remove('hidden');
    navRegistro.classList.remove('active');
    navInicio.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function irARegistro(e) {
    if (e) e.preventDefault();
    vistaInicio.classList.add('hidden');
    vistaRegistro.classList.remove('hidden');
    navInicio.classList.remove('active');
    navRegistro.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navInicio.addEventListener('click', irAInicio);
navRegistro.addEventListener('click', irARegistro);
btnVolverInicio.addEventListener('click', irAInicio);

// ==========================================
// 1. BÚSQUEDA Y FILTROS DE PLANTAS
// ==========================================
const plantFilterBtn = document.getElementById('plantFilterBtn');
const plantFilterDropdown = document.getElementById('plantFilterDropdown');
const plantFilterOpts = document.querySelectorAll('.plant-filter-opt');
const plantSearchInput = document.getElementById('plantSearchInput');
const executePlantSearch = document.getElementById('executePlantSearch');

plantFilterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    plantFilterDropdown.classList.toggle('hidden');
});

plantFilterOpts.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        const selected = Array.from(plantFilterOpts)
            .filter(i => i.checked)
            .map(i => i.value);
        
        if (selected.length > 0) {
            showInfoModal(
                'Filtros Aplicados',
                `Se han aplicado los siguientes filtros: ${selected.join(', ')}.`
            );
        }
    });
});

function selectPlantExample(plantName) {
    plantSearchInput.value = plantName;
}

executePlantSearch.addEventListener('click', () => {
    const query = plantSearchInput.value.trim();
    const activeFilters = Array.from(plantFilterOpts)
        .filter(i => i.checked)
        .map(i => i.value);

    const filterText = activeFilters.length > 0 
        ? ` aplicando filtros (${activeFilters.join(', ')})` 
        : '';

    showInfoModal(
        'Búsqueda Generada',
        query 
            ? `Mostrando resultados para "${query}"${filterText}.`
            : `Mostrando todas las plantas disponibles${filterText}.`
    );
});

// ==========================================
// 2. ASISTENTE DE IA (FOTO Y ENCUESTA)
// ==========================================
const analyzePhotoBtn = document.getElementById('analyzePhotoBtn');
const photoInput = document.getElementById('photoInput');
const createSurveyBtn = document.getElementById('createSurveyBtn');

analyzePhotoBtn.addEventListener('click', () => photoInput.click());

photoInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        showInfoModal(
            'Asistente de IA',
            `Analizando la fotografía "${e.target.files[0].name}" para identificar estado y cuidados...`
        );
    }
});

createSurveyBtn.addEventListener('click', () => {
    showInfoModal(
        'Asistente IA - Creación de Encuesta',
        'Generando asistente interactivo para redactar una nueva encuesta comunitaria del huerto...'
    );
});

// ==========================================
// 3. LISTA DE HERRAMIENTAS Y FILTRO DE ESTADO
// ==========================================
const toolFilterBtn = document.getElementById('toolFilterBtn');
const toolFilterDropdown = document.getElementById('toolFilterDropdown');
const toolStatusRadios = document.querySelectorAll('input[name="toolStatus"]');
const toolCards = document.querySelectorAll('.tool-item-card');
const toolSearchInput = document.getElementById('toolSearchInput');

toolFilterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toolFilterDropdown.classList.toggle('hidden');
});

toolStatusRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        const status = e.target.value;
        
        toolCards.forEach(card => {
            if (status === 'Todos' || card.dataset.status === status) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });

        toolFilterDropdown.classList.add('hidden');
        showInfoModal(
            'Filtro Aplicado',
            `Se ha aplicado el filtro de herramientas por estado: ${status}.`
        );
    });
});

toolSearchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    toolCards.forEach(card => {
        const name = card.querySelector('.tool-name').textContent.toLowerCase();
        card.style.display = name.includes(term) ? 'flex' : 'none';
    });
});

// ==========================================
// 4. CONSULTA POR VOZ
// ==========================================
document.getElementById('voiceBtn').addEventListener('click', () => {
    showInfoModal('Consulta por Voz', 'Micrófono activado. Realiza tu consulta sobre el huerto...');
});

function triggerVoiceExample(question) {
    showInfoModal('Consulta por Voz', `Respondiendo a: "${question}"`);
}

// ==========================================
// 5. REGISTRO DE PARCELA Y ASISTENTE IA
// ==========================================
const btnRegistrarParcela = document.getElementById('btnRegistrarParcela');
const btnSimplificarIA = document.getElementById('btnSimplificarIA');
const creadorInput = document.getElementById('creadorInput');
const codigoParcelaInput = document.getElementById('codigoParcelaInput');
const instruccionesInput = document.getElementById('instruccionesInput');

btnRegistrarParcela.addEventListener('click', () => {
    const creador = creadorInput.value.trim() || 'Sin nombre';
    const codigo = codigoParcelaInput.value.trim() || 'Sin código';

    // Primera ventana: confirmar el registro
    showConfirmDialog(
        'Confirmar Registro',
        `¿Deseas confirmar el registro de la parcela "${codigo}" a nombre de ${creador}?`,
        () => {
            // Segunda ventana tras confirmar: Registro exitoso
            showInfoModal(
                'Registro Exitoso',
                `La parcela "${codigo}" ha sido registrada exitosamente.`
            );
            creadorInput.value = '';
            codigoParcelaInput.value = '';
            instruccionesInput.value = '';
        }
    );
});

btnSimplificarIA.addEventListener('click', () => {
    const textoActual = instruccionesInput.value.trim();
    if (!textoActual) {
        showInfoModal(
            'Asistente de IA',
            'Escribe primero las instrucciones en el cuadro superior para poder simplificarlas.'
        );
        return;
    }

    // Simulación de simplificación de instrucciones con IA
    instruccionesInput.value = `• Resumen IA: ${textoActual.slice(0, 60)}... (Riego moderado y revisión semanal).`;
    showInfoModal(
        'Instrucciones Simplificadas',
        'El Asistente de IA ha resumido y clarificado las instrucciones de la parcela.'
    );
});

// Cerrar menús desplegables al hacer clic fuera
document.addEventListener('click', () => {
    plantFilterDropdown.classList.add('hidden');
    toolFilterDropdown.classList.add('hidden');
});
