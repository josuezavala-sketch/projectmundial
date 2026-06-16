/**
 * APLICACIÓN PRINCIPAL
 * API del Simulador del Mundial 2026
 */

import express from "express";
import cors from "cors";
import equiposRoutes from "./routes/equipos.js";
import gruposRoutes from "./routes/grupos.js";
import partidosRoutes from "./routes/partidos.js";
import simulacionRoutes from "./routes/simulacion.js";

// Crear aplicación Express
const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Habilitar CORS para permitir peticiones desde el frontend (Vite dev server)
app.use(cors());

// Middleware para logs
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Rutas
app.use("/equipos", equiposRoutes);
app.use("/grupos", gruposRoutes);
app.use("/partidos", partidosRoutes);
app.use("/", simulacionRoutes);

// Ruta raíz - Bienvenida
app.get("/", (req, res) => {
  res.json({
    success: true,
    mensaje: "Bienvenido a la API del Simulador del Mundial 2026",
    endpoints: {
      equipos: {
        GET: "/equipos - Obtener todos los equipos",
        POST: "/equipos - Crear nuevo equipo",
        PUT: "/equipos/:id - Actualizar equipo",
        DELETE: "/equipos/:id - Eliminar equipo"
      },
      grupos: {
        GET: "/grupos - Obtener todos los grupos",
        GET: "/grupos/:id - Obtener grupo específico",
        POST: "/grupos - Crear nuevo grupo",
        PUT: "/grupos/:id - Actualizar grupo",
        DELETE: "/grupos/:id - Eliminar grupo"
      },
      partidos: {
        GET: "/partidos - Obtener todos los partidos",
        GET: "/partidos?estado=pendiente - Filtrar por estado",
        GET: "/partidos/:id - Obtener partido específico",
        GET: "/partidos/grupo/:grupoId - Obtener partidos de un grupo",
        POST: "/partidos - Crear nuevo partido",
        PUT: "/partidos/:id - Actualizar partido",
        DELETE: "/partidos/:id - Eliminar partido"
      },
      simulacion: {
        POST: "/simular-fase-grupos - Simular todos los partidos pendientes",
        GET: "/tablas-posiciones - Obtener tablas de los 12 grupos",
        GET: "/clasificados-ronda-32 - Obtener 32 clasificados a Ronda de 32"
      }
    }
  });
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint no encontrado",
    ruta: req.path,
    metodo: req.method
  });
});

// Puerto
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  SIMULADOR MUNDIAL 2026 - API Server   ║
║  🚀 Servidor escuchando en puerto ${PORT}      ║
║  📍 http://localhost:${PORT}                   ║
╚════════════════════════════════════════╝
  `);
});
