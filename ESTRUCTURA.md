# 🌍 Simulador Mundial 2026 - Estructura del Proyecto

## 📂 Árbol de Carpetas Completo

```
c:\Users\USER\Desktop\Mundial\
│
├── 📁 src/                          ← BACKEND (Node.js + Express)
│   ├── 📁 config/                   (Configuración futura)
│   │
│   ├── 📁 data/
│   │   └── 📄 index.js              ⭐ Estado global (48 equipos, 12 grupos, 72 partidos)
│   │
│   ├── 📁 controllers/
│   │   ├── 📄 equiposController.js      (CRUD: GET, POST, PUT, DELETE)
│   │   ├── 📄 gruposController.js       (Gestión de grupos)
│   │   ├── 📄 partidosController.js     (Calendario de partidos)
│   │   └── 📄 simulacionController.js   ⭐ Lógica de simulación + cálculos
│   │
│   ├── 📁 routes/
│   │   ├── 📄 equipos.js            (Rutas: GET, POST, PUT, DELETE)
│   │   ├── 📄 grupos.js             (Rutas: GET, POST)
│   │   ├── 📄 partidos.js           (Rutas: GET + filtros)
│   │   └── 📄 simulacion.js         ⭐ POST /simular-fase-grupos, GET /tablas-posiciones, etc
│   │
│   └── 📄 app.js                    ⭐ Punto de entrada: http://localhost:3000
│
├── 📁 frontend/                     ← FRONTEND (Vue 3 + Tailwind)
│   ├── 📁 src/
│   │   ├── 📁 views/
│   │   │   ├── 📄 EquiposView.vue       (Grid de 48 equipos)
│   │   │   ├── 📄 GruposView.vue        (12 grupos con 4 equipos)
│   │   │   ├── 📄 PartidosView.vue      (72 partidos con filtros)
│   │   │   ├── 📄 SimulacionView.vue    (Botón simular + info)
│   │   │   ├── 📄 TablasView.vue        (Tablas de 12 grupos)
│   │   │   └── 📄 ClasificadosView.vue  (32 clasificados)
│   │   │
│   │   ├── 📁 services/
│   │   │   └── 📄 api.js            ⭐ Cliente HTTP (fetch)
│   │   │
│   │   ├── 📄 App.vue               (Componente raíz + nav)
│   │   ├── 📄 main.js               (Entrada Vue)
│   │   └── 📄 style.css             (Estilos Tailwind CSS)
│   │
│   ├── 📄 index.html                ⭐ HTML principal
│   ├── 📄 vite.config.js            (Vite + Proxy a :3000)
│   ├── 📄 tailwind.config.js        (Colores + componentes)
│   ├── 📄 postcss.config.js         (PostCSS + autoprefixer)
│   ├── 📄 package.json              (Dependencias)
│   ├── 📄 README.md                 (Documentación frontend)
│   └── 📄 .gitignore
│
├── 📄 package.json                  (Express, nodemon)
├── 📄 package-lock.json
├── 📄 README.md                     ⭐ Documentación API
├── 📄 INSTRUCCIONES.md              (Instalación)
├── 📄 GUIA_COMPLETA.md              (Esta guía)
├── 📄 test.http                     (Pruebas HTTP)
├── 📄 .gitignore
│
└── 📁 node_modules/                 (Dependencias Backend)
    ├── express/
    ├── nodemon/
    └── ... (95+ paquetes)

## 🚀 Servidores Activos

### Backend
- 🔗 URL: http://localhost:3000
- 📦 Dependencias: Express, Node.js
- 📝 Scripts: npm run dev, npm start, npm run dev:nodemon
- 📂 Ubicación: c:\Users\USER\Desktop\Mundial\

### Frontend
- 🔗 URL: http://localhost:5173
- 🎨 Tecnología: Vue 3 + Vite + Tailwind CSS
- 📝 Scripts: npm run dev, npm run build, npm run preview
- 📂 Ubicación: c:\Users\USER\Desktop\Mundial\frontend\
- 🔀 Proxy: http://localhost:5173/api → http://localhost:3000

---

## 📊 Endpoints API (Backend)

### CRUD Equipos
```
GET    /equipos              (Obtener todos - 48)
POST   /equipos              (Crear equipoi)
PUT    /equipos/:id          (Actualizar)
DELETE /equipos/:id          (Eliminar)
```

### Gestión Grupos
```
GET    /grupos               (Obtener todos - 12)
GET    /grupos/:id           (Grupo específico)
POST   /grupos               (Actualizar grupo)
```

### Calendario Partidos
```
GET    /partidos             (Todos - 72)
GET    /partidos?estado=X    (Filtrar)
GET    /partidos/:id         (Partido específico)
GET    /partidos/grupo/:id   (6 partidos del grupo)
```

### Simulación
```
POST   /simular-fase-grupos  ⭐ Simula los 72 partidos
GET    /tablas-posiciones    ⭐ Calcula dinámicamente
GET    /clasificados-ronda-32 ⭐ 32 clasificados (12+12+8)
```

---

## 🎯 Funcionalidades por Vista

### 1. EquiposView
- Muestra 48 equipos en grid (3 columnas)
- Tarjetas con: Nombre, País, Grupo, Confederación
- Efecto hover interactivo

### 2. GruposView
- 12 grupos en grid (3 columnas)
- Cada grupo con 4 equipos
- Badges de posición: 1.º (Oro), 2.º (Plata), 3.º (Bronce), 4.º (Gris)

### 3. PartidosView
- 72 partidos en grid (2 columnas)
- Filtros: Todos, Pendientes, Jugados
- Muestra: Equipo Local vs Visitante
- Marcador después de simular
- Status: Pendiente (amarillo) o Jugado (verde)

### 4. SimulacionView
- Botón grande: "▶️ Simular Fase de Grupos"
- Resultado con contador de partidos simulados
- Información del torneo (3 cards)
- Detalles del algoritmo

### 5. TablasView
- 12 tablas (2 por fila)
- Columnas: Pos, Equipo, PJ, PG, PE, PP, GF, GC, DG, Pts
- Resaltado: 1.º (amarillo), 2.º (gris)
- Ordenamiento: Puntos > DG > GF

### 6. ClasificadosView
- Tabla de 32 clasificados
- Resumen: 12 primeros + 12 segundos + 8 mejores terceros
- Badges por tipo de clasificación
- Todas las estadísticas

---

## 🎨 Paleta de Colores

```css
world-blue:   #1e3a8a  (Azul principal - Headers, textos importantes)
world-gold:   #fbbf24  (Oro - Badges 1.º, acentos)
world-green:  #10b981  (Verde - Botones success, estado jugado)
world-red:    #ef4444  (Rojo - Errores, estado negativo)

Grises:       #f3f4f6, #e5e7eb, #d1d5db, #9ca3af  (Backgrounds, bordes)
```

---

## 📈 Cálculos de Simulación

### Puntos
- Victoria: **3 puntos**
- Empate: **1 punto**
- Derrota: **0 puntos**

### Ordenamiento
1. **Puntos** (descendente)
2. **Diferencia de Goles** (descendente)
3. **Goles a Favor** (descendente)

### Clasificación Ronda 32
- 12 × 1.º lugar = 12 equipos
- 12 × 2.º lugar = 12 equipos
- 8 × mejores 3.º = 8 equipos
- **Total: 32 equipos**

---

## 🔄 Flujo de Datos

```
Frontend (Vue)
    ↓
apiService.js (fetch API)
    ↓
Vite Proxy (localhost:5173/api)
    ↓
Backend Express (localhost:3000)
    ↓
Controllers (lógica)
    ↓
Data/State (en memoria)
    ↓
JSON Response
    ↓
Vue State (ref/computed)
    ↓
Render (Tailwind CSS)
    ↓
Usuario ve UI ✨
```

---

## 📝 Características Implementadas

### Backend
✅ 48 equipos en 12 grupos  
✅ 72 partidos en Round Robin  
✅ CRUD completo de equipos  
✅ Simulación de goles aleatorios (0-4)  
✅ Cálculo dinámico de tablas  
✅ Algoritmo de clasificación (Pts > DG > GF)  
✅ 8 mejores terceros ordenados  
✅ Almacenamiento en memoria  
✅ ES Modules (import/export)  
✅ Bien comentado y documentado  

### Frontend
✅ Vue 3 con Composition API  
✅ 6 vistas temáticas  
✅ Tailwind CSS completo  
✅ Responsive (desktop, tablet, móvil)  
✅ Fetch API con cliente custom  
✅ Estado reactivo (ref, computed)  
✅ Ciclo de vida (onMounted)  
✅ Vite proxy a backend  
✅ Componentes modulares  
✅ Tablas con estilos profesionales  

---

## 🛠️ Instalación Rápida

```bash
# 1. Backend
cd c:\Users\USER\Desktop\Mundial
npm install

# 2. Frontend
cd frontend
npm install

# 3. Iniciar (en 2 terminales)
# Terminal 1:
npm run dev

# Terminal 2 (en frontend/):
npm run dev
```

---

## 📱 Acceso

Abre tu navegador: **http://localhost:5173**

---

## 🎓 Tecnologías Utilizadas

### Backend
- **Runtime**: Node.js 24.12.0
- **Framework**: Express 4.18.2
- **Desarrollo**: nodemon 3.0.1
- **Formato**: ES Modules

### Frontend
- **Framework**: Vue 3
- **Bundler**: Vite 4.4.9
- **Estilos**: Tailwind CSS 3.3.3
- **HTTP Client**: Fetch API nativa
- **PostCSS**: autoprefixer

### Full Stack
- **Arquitectura**: MVC (Backend) + Composition API (Frontend)
- **Comunicación**: REST API + JSON
- **Proxy**: Vite Dev Proxy
- **Estado**: En Memoria (arrays globales)

---

## 📚 Documentación Adicional

1. **Backend**: `README.md`
2. **Instalación**: `INSTRUCCIONES.md`
3. **Frontend**: `frontend/README.md`
4. **Pruebas API**: `test.http`
5. **Esta guía**: `GUIA_COMPLETA.md`

---

**¡Tu simulador del Mundial 2026 está listo para usar!** ⚽

Para empezar: http://localhost:5173
