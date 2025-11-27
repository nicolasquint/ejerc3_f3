import express from 'express';
import morgan from 'morgan';
import clientesRoutes from './routes/clientesRoutes.js';
import articulosRoutes from './routes/articulosRoutes.js';
import { connectDB } from './config/db.js';

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.use('/api/clientes', clientesRoutes);
app.use('/api/articulos', articulosRoutes);

// Ruta base
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API Empresa - Ejercicio 03 Fase 3',
    rutas: ['/api/clientes', '/api/articulos']
  });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error.message);
  }
};

startServer();
