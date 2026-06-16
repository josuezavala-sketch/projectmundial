# 🎨 Frontend - Simulador Mundial 2026

Frontend moderno con **Vue 3** y **Tailwind CSS** para consumir la API del simulador.

## 🛠️ Tecnologías

- **Vue 3**: Framework reactivo
- **Vite**: Bundler ultrarrápido
- **Tailwind CSS**: Diseño utility-first
- **Axios/Fetch**: Cliente HTTP

## 📦 Instalación

### 1. Instalar dependencias

```bash
cd c:\Users\USER\Desktop\Mundial\frontend
npm install
```

### 2. Ejecutar en desarrollo

```bash
npm run dev
```

El frontend estará disponible en: **`http://localhost:5173`**

## 🎯 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/        (Componentes reutilizables)
│   ├── views/            (Vistas principales)
│   │   ├── EquiposView.vue
│   │   ├── GruposView.vue
│   │   ├── PartidosView.vue
│   │   ├── SimulacionView.vue
│   │   ├── TablasView.vue
│   │   └── ClasificadosView.vue
│   ├── services/
│   │   └── api.js        (Cliente HTTP)
│   ├── App.vue           (Componente raíz)
│   ├── main.js          (Punto de entrada)
│   └── style.css        (Estilos Tailwind)
├── index.html           (HTML principal)
├── vite.config.js       (Configuración Vite)
├── tailwind.config.js   (Configuración Tailwind)
├── postcss.config.js    (Configuración PostCSS)
└── package.json
```

## 📱 Pantallas Disponibles

### 1. **👥 Equipos**
Muestra todos los 48 equipos en tarjetas con información:
- Nombre del equipo
- País
- Grupo
- Confederación

### 2. **🏆 Grupos**
Visualiza los 12 grupos con sus 4 equipos cada uno:
- Posición en el grupo (1.º, 2.º, 3.º, 4.º)
- Información de cada equipo
- Diseño de cards responsive

### 3. **📅 Partidos**
Calendario de los 72 partidos de fase de grupos:
- Filtros por estado: Todos, Pendientes, Jugados
- Visualización de marcadores
- Información de equipos local y visitante

### 4. **⚡ Simulación**
Controla la simulación de la fase de grupos:
- Botón para simular todos los partidos
- Información de la simulación
- Estadísticas del torneo

### 5. **📊 Tablas de Posiciones**
Muestra las tablas de los 12 grupos con:
- Posición, Equipo, País
- PJ, PG, PE, PP
- GF, GC, DG
- Puntos ordenados

### 6. **✅ Clasificados a Ronda de 32**
Lista de los 32 equipos clasificados:
- 12 primeros lugares (en oro)
- 12 segundos lugares (en plata)
- 8 mejores terceros (en bronce)
- Tabla con todas las estadísticas

## 🎨 Diseño Tailwind CSS

### Colores Personalizados
- `world-blue`: #1e3a8a
- `world-gold`: #fbbf24
- `world-green`: #10b981
- `world-red`: #ef4444

### Componentes CSS Reutilizables
- `.btn-primary` - Botón primario azul
- `.btn-secondary` - Botón secundario gris
- `.btn-success` - Botón verde
- `.card` - Tarjeta base
- `.card-hover` - Tarjeta con efecto hover
- `.badge` - Insignia de posición
- `.table-header` - Encabezado de tabla
- `.table-cell` - Celda de tabla

## 🔄 Integración con API

El frontend se conecta automáticamente a la API en `http://localhost:3000`.

### Cliente HTTP (`api.js`)
```javascript
// Ejemplos de uso
const equipos = await apiService.getEquipos();
const grupos = await apiService.getGrupos();
const partidos = await apiService.getPartidos();
await apiService.simularFaseGrupos();
const tablas = await apiService.getTablasposiciones();
const clasificados = await apiService.getClasificadosRonda32();
```

## 🚀 Build para Producción

```bash
npm run build
```

Genera la carpeta `dist/` con los archivos optimizados.

## 👀 Preview de Build

```bash
npm run preview
```

Previsualiza la build de producción.

## 📋 Scripts Disponibles

```json
{
  "dev": "vite",           // Desarrollo
  "build": "vite build",   // Build producción
  "preview": "vite preview" // Preview de build
}
```

## 🎯 Funcionalidades Clave

✅ **Interfaz Responsiva** - Funciona en desktop, tablet y móvil
✅ **Componentes Vue 3** - Con Composition API
✅ **Estado Reactivo** - Con `ref` y `computed`
✅ **Ciclo de Vida** - Con `onMounted`
✅ **Fetch de Datos** - Cliente API custom
✅ **Diseño Moderno** - Tailwind CSS
✅ **Colores Temáticos** - Paleta de Mundial
✅ **Animaciones** - Transiciones suaves
✅ **Tablas Dinámicas** - Con estilos personalizados
✅ **Filtros Interactivos** - Filtrado en tiempo real

## 🐛 Troubleshooting

### Error: "Cannot connect to http://localhost:3000"
**Solución:** Asegúrate de que el servidor backend está corriendo en otra terminal.

### Frontend no carga en http://localhost:5173
**Solución:** Verifica que el puerto 5173 no esté ocupado:
```bash
# Cambiar puerto
$env:VITE_PORT=5174; npm run dev
```

### Estilos Tailwind no se aplican
**Solución:** Reconstruye el CSS:
```bash
npm run build
npm run preview
```

---

**¡Disfruta del simulador del Mundial 2026 con interfaz moderna!** ⚽🎨
