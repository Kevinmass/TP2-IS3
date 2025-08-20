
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

// Mantener la función loadQuotes para actualizar la lista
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

function showLoader() {
    document.querySelector('.loader').style.display = 'block';
    document.querySelector('.quote-container').classList.add('hidden');
}

function hideLoader() {
    document.querySelector('.loader').style.display = 'none';
}

async function showNewQuote() {
    const quote = await fetchRandomQuote();
    document.getElementById('quote-text').textContent = quote;
    hideLoader();
    document.querySelector('.quote-container').classList.remove('hidden');
}

// Fetch a random quote from the backend API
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
