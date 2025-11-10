const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const app = express();
const port = process.env.PORT || 3000;

// Configurar conexión a PostgreSQL
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false
  }
);

// Definir modelo Quote
const Quote = sequelize.define('Quote', {
  text: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  timestamps: false
});

// Sincronizar base de datos
sequelize.sync()
  .then(() => console.log('Base de datos conectada y modelos sincronizados'))
  .catch(err => console.error('Error de conexión a la base de datos:', err));

app.use(express.static('public'));
app.use(express.json());

/**
 * Endpoint de health check para verificar el estado de la aplicación
 * @param {Object} req - Objeto de solicitud HTTP
 * @param {Object} res - Objeto de respuesta HTTP
 * @returns {Object} JSON con estado healthy y timestamp
 */
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date() });
});

/**
 * Endpoint para obtener todas las frases motivacionales almacenadas
 * @param {Object} req - Objeto de solicitud HTTP
 * @param {Object} res - Objeto de respuesta HTTP
 * @returns {Array<string>} Array de frases motivacionales o error 500
 */
app.get('/api/quotes', async (req, res) => {
  try {
    const quotes = await Quote.findAll();
    const quotesText = quotes.map(q => q.text);
    res.json(quotesText);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las frases' });
  }
});

/**
 * Endpoint para crear una nueva frase motivacional
 * @param {Object} req - Objeto de solicitud HTTP con body {text: string}
 * @param {Object} res - Objeto de respuesta HTTP
 * @returns {Object} Frase creada (201) o error de validación (400) o error interno (500)
 */
app.post('/api/quotes', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: 'El texto de la frase es requerido' });
    }

    const newQuote = await Quote.create({ text: text.trim() });
    res.status(201).json(newQuote);
  } catch (error) {
    console.error('Error al crear frase:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
