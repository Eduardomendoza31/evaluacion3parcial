// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Cargar variables de entorno
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Para leer JSON del body

// Conexión a MongoDB
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/visitas_odontologia';

mongoose
  .connect(mongoUri)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch((err) => console.error('❌ Error al conectar a MongoDB:', err));

// Esquema y Modelo de Visita
const visitaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
  },
  motivo: {
    type: String,
    required: [true, 'El motivo de la visita es obligatorio'],
    trim: true,
  },
  fecha: {
    type: Date,
    default: Date.now,
  },
});

const Visita = mongoose.model('Visita', visitaSchema);

// Rutas

// POST /visitas -> crear visita
app.post('/visitas', async (req, res) => {
  try {
    const { nombre, motivo } = req.body;

    // Validaciones backend
    if (!nombre || !motivo) {
      return res.status(400).json({
        ok: false,
        message: 'Nombre y motivo son requeridos',
      });
    }

    const nuevaVisita = await Visita.create({ nombre, motivo });

    res.status(201).json({
      ok: true,
      message: 'Visita registrada con éxito',
      data: nuevaVisita,
    });
  } catch (error) {
    console.error('Error en POST /visitas:', error);
    res.status(500).json({
      ok: false,
      message: 'Error al registrar la visita',
    });
  }
});

// GET /visitas -> listar visitas
app.get('/visitas', async (req, res) => {
  try {
    const visitas = await Visita.find().sort({ fecha: -1 });

    res.json({
      ok: true,
      data: visitas,
    });
  } catch (error) {
    console.error('Error en GET /visitas:', error);
    res.status(500).json({
      ok: false,
      message: 'Error al obtener las visitas',
    });
  }
});

// Levantar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor backend conectado en http://localhost:${PORT}`);
});
