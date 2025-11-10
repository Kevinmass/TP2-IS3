
// Manejar envío del formulario
document.getElementById('addQuoteForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const textarea = document.getElementById('quoteText');
  const messageContainer = document.getElementById('messageContainer');
  const quoteText = textarea.value.trim();
  
  if (!quoteText) {
    showMessage('Por favor escribe una frase válida', 'error');
    return;
  }
  
  try {
    const response = await fetch('/api/quotes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: quoteText })
    });
    
    if (!response.ok) {
      throw new Error(await response.text());
    }
    
    showMessage('¡Frase agregada con éxito!', 'success');
    textarea.value = '';
    // Recargar las frases
    loadQuotes();
  } catch (error) {
    console.error('Error:', error);
    showMessage('Error al guardar la frase. Intenta nuevamente.', 'error');
  }
});

/**
 * Muestra un mensaje temporal en la interfaz de usuario
 * @param {string} text - El texto del mensaje a mostrar
 * @param {string} type - Tipo de mensaje ('success', 'error', 'info') por defecto 'info'
 */
function showMessage(text, type = 'info') {
  messageContainer.textContent = text;
  messageContainer.className = `message ${type}`;
  setTimeout(() => {
    messageContainer.textContent = '';
    messageContainer.className = 'message';
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    // Cargar citas y mostrar una al azar al inicio
    showNewQuote();
});

/**
 * Carga todas las frases desde la API (función auxiliar para futuras funcionalidades)
 * Actualmente no actualiza la UI pero mantiene la lista local sincronizada
 * @returns {Promise<void>} No retorna valor, maneja errores internamente
 */
function loadQuotes() {
  fetch('/api/quotes')
    .then(response => response.json())
    .then(quotes => {
      // Actualizar la lista local si es necesario
    })
    .catch(error => console.error('Error cargando frases:', error));
}

// Mover el event listener dentro de DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // Cargar citas y mostrar una al azar al inicio
    showNewQuote();
    
    // Agregar event listener al botón de nueva frase
    document.getElementById('new-quote').addEventListener('click', () => {
        showLoader();
        setTimeout(showNewQuote, 1500);
    });
});

/**
 * Muestra el indicador de carga y oculta el contenedor de frases
 * Se utiliza durante las transiciones de carga de nuevas frases
 */
function showLoader() {
    document.querySelector('.loader').style.display = 'block';
    document.querySelector('.quote-container').classList.add('hidden');
}

/**
 * Oculta el indicador de carga
 * Se llama después de completar la carga de una nueva frase
 */
function hideLoader() {
    document.querySelector('.loader').style.display = 'none';
}

/**
 * Obtiene y muestra una nueva frase motivacional aleatoria
 * Actualiza el DOM con la nueva frase y maneja la UI de carga
 * @returns {Promise<void>} No retorna valor, actualiza la interfaz directamente
 */
async function showNewQuote() {
    const quote = await fetchRandomQuote();
    document.getElementById('quote-text').textContent = quote;
    hideLoader();
    document.querySelector('.quote-container').classList.remove('hidden');
}

/**
 * Obtiene una frase aleatoria desde la API del backend
 * Realiza la selección aleatoria en el frontend para simular frases aleatorias
 * @returns {Promise<string>} Frase motivacional aleatoria o mensaje de error/fallback
 */
async function fetchRandomQuote() {
    try {
        const response = await fetch('/api/quotes');
        if (!response.ok) throw new Error('Error al obtener frases');

        const quotes = await response.json();

        if (!Array.isArray(quotes) || quotes.length === 0) {
            return "La base de datos está vacía. ¡Agrega tu primera frase motivacional!";
        }

        // Seleccionar índice aleatorio del array recibido
        const randomIndex = Math.floor(Math.random() * quotes.length);
        return quotes[randomIndex];
    } catch (error) {
        console.error('Error:', error);
        return "Error cargando frases. Intenta recargar la página.";
    }
}
