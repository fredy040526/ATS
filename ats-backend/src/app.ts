import express from 'express';
import cors from 'cors';
import evaluacionRoutes from './infraestructure/routes/evaluacionRoutes';
import usuarioRoutes from './infraestructure/routes/usuarioroutes';
import authRoutes from './infraestructure/routes/authroutes';
import vacanteRoutes from './infraestructure/routes/vacanteroutes';
import candidatoRoutes from './infraestructure/routes/candidatoroutes';
import entrevistaRoutes from './infraestructure/routes/entrevistaroutes';
import { errorHandler, notFoundHandler } from './infraestructure/middleware/error-handler';

const app = express();

const allowedOrigins = (
  process.env.CORS_ORIGINS ??
  'http://localhost:4200,http://localhost:8100,http://localhost:8080,http://127.0.0.1:8080'
)
  .split(',')
  .map((origin) => origin.trim());

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

// Registrar las rutas de evaluación de hojas de vida con IA
app.use('/api', evaluacionRoutes);
app.use('/api', usuarioRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/vacantes', vacanteRoutes);
app.use('/api', candidatoRoutes);
app.use('/api/entrevistas', entrevistaRoutes);

app.get('/', (req, res) => {
  res.send('¡Servidor del ATS funcionando!');
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;