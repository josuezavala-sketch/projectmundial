# 🌍 Simulador Mundial 2026 - Guía Completa

## ✅ Estado del Proyecto

Tu proyecto está **100% funcional** con un **backend API completo** y un **frontend moderno con Vue 3 + Tailwind CSS**.

### Servidores Activos

| Servidor | URL | Estado | Tecnología |
|----------|-----|--------|------------|
| **Backend API** | http://localhost:3000 | ✅ Corriendo | Node.js + Express |
| **Frontend** | http://localhost:5173 | ✅ Corriendo | Vue 3 + Vite |
| **API Proxy** | http://localhost:5173/api | ✅ Configurado | Vite Proxy |

---

## 🚀 Cómo Acceder

### 1️⃣ Abre tu navegador
Accede a: **http://localhost:5173**

### 2️⃣ Verás una interfaz moderna con 6 secciones:

```
┌─────────────────────────────────────────────────────────┐
│  ⚽ Mundial 2026 Simulator                              │
│  [👥 Equipos] [🏆 Grupos] [📅 Partidos] [⚡ Simular]  │
│  [📊 Tablas] [✅ Clasificados]                          │
└─────────────────────────────────────────────────────────┘
```

---

## 📱 Secciones Disponibles

### 1. **👥 Equipos**
- Visualización de los **48 equipos** en grid responsivo
- Información: Nombre, País, Grupo, Confederación
- Tarjetas interactivas con efecto hover

### 2. **🏆 Grupos**
- Los **12 grupos** (A-L) con sus equipos
- Posiciones: 1.º (Oro), 2.º (Plata), 3.º (Bronce), 4.º (Gris)
- Diseño en cards organizadas

### 3. **📅 Partidos**
- Todos los **72 partidos** de fase de grupos
- **Filtros**: Todos, Pendientes, Jugados
- Visualización: Local vs Visitante
- Marcadores después de simulación

### 4. **⚡ Simular**
- Botón de simulación de la fase de grupos
- Genera goles aleatorios (0-4 por equipo)
- Muestra estadísticas de la simulación
- Información del torneo y algoritmo

### 5. **📊 Tablas de Posiciones**
- Tablas de los **12 grupos**
- Columnas: Pos, Equipo, PJ, PG, PE, PP, GF, GC, DG, Pts
- Colores destacados para primeros y segundos
- Ordenamiento: Puntos > DG > GF

### 6. **✅ Clasificados a Ronda de 32**
- Los **32 equipos** clasificados
- Desglose: 12 primeros + 12 segundos + 8 mejores terceros
- Tabla completa con estadísticas
- Badges por clasificación

---

## 🎨 Diseño Tailwind CSS

### Colores Temáticos

```
Azul Principal:    #1e3a8a (world-blue)
Oro:               #fbbf24 (world-gold)
Verde:             #10b981 (world-green)
Rojo:              #ef4444 (world-red)
```

### Características de Diseño

✨ **Responsive**: Desktop, Tablet, Móvil  
🎯 **Grid System**: Adaptable a cualquier pantalla  
🎨 **Colores Consistentes**: Paleta mundial  
⚡ **Animaciones**: Transiciones suaves  
📊 **Tablas Diseñadas**: Estilos profesionales  
🏆 **Badges**: Insignias de posición  

---

## 🔌 Integración API

### Flujo de Datos

```
Vue Component
    ↓
apiService (fetch)
    ↓
Proxy http://localhost:5173/api
    ↓
Backend http://localhost:3000
    ↓
Respuesta JSON
    ↓
Vue State (ref/computed)
    ↓
Render UI
```

### Cliente API Disponible

El archivo [`src/services/api.js`](../frontend/src/services/api.js) expone todos estos métodos:

```javascript
// Equipos
apiService.getEquipos()
apiService.createEquipo(equipo)
apiService.updateEquipo(id, equipo)
apiService.deleteEquipo(id)

// Grupos
apiService.getGrupos()
apiService.getGrupoById(id)

// Partidos
apiService.getPartidos(filtros)
apiService.getPartidosPorGrupo(grupoId)

// Simulación
apiService.simularFaseGrupos()
apiService.getTablasposiciones()
apiService.getClasificadosRonda32()
```

---

## 📁 Estructura del Frontend

```
frontend/
├── src/
│   ├── components/          (Componentes reutilizables)
│   ├── views/              (Vistas principales - 6 archivos)
│   │   ├── EquiposView.vue
│   │   ├── GruposView.vue
│   │   ├── PartidosView.vue
│   │   ├── SimulacionView.vue
│   │   ├── TablasView.vue
│   │   └── ClasificadosView.vue
│   ├── services/
│   │   └── api.js          (Cliente HTTP)
│   ├── App.vue             (Componente principal)
│   ├── main.js             (Punto de entrada)
│   └── style.css           (Estilos Tailwind)
├── index.html              (HTML principal)
├── vite.config.js          (Config Vite + Proxy)
├── tailwind.config.js      (Config Tailwind)
├── postcss.config.js       (Config PostCSS)
├── package.json
└── README.md
```

---

## 🎮 Guía de Uso Paso a Paso

### Paso 1: Explorar Equipos
1. Abre http://localhost:5173
2. Ve a la sección **👥 Equipos**
3. Verás los 48 equipos en tarjetas

### Paso 2: Ver Grupos
1. Ve a **🏆 Grupos**
2. Observa los 12 grupos con sus 4 equipos
3. Nota los badges de posición (Oro, Plata, Bronce)

### Paso 3: Ver Calendario
1. Ve a **📅 Partidos**
2. Verás los 72 partidos pendientes
3. Usa los filtros para ver Todos, Pendientes o Jugados

### Paso 4: Simular
1. Ve a **⚡ Simular**
2. Haz clic en **▶️ Simular Fase de Grupos**
3. Espera a que se simule (debería ser rápido)

### Paso 5: Ver Tablas
1. Ve a **📊 Tablas**
2. Observa la tabla de cada grupo
3. Nota los puntos, goles y diferencia de goles

### Paso 6: Ver Clasificados
1. Ve a **✅ Clasificados**
2. Verás los 32 equipos clasificados
3. Nota los badges de oro (1.º), plata (2.º) y bronce (3.º)

---

## 🛠️ Comandos Disponibles

### Backend (en `c:\Users\USER\Desktop\Mundial`)

```bash
npm run dev          # Desarrollo con node --watch
npm start            # Servidor normal
npm run dev:nodemon  # Desarrollo con nodemon
```

### Frontend (en `c:\Users\USER\Desktop\Mundial\frontend`)

```bash
npm run dev          # Desarrollo (vite dev)
npm run build        # Build para producción
npm run preview      # Preview de build
```

---

## 📊 Características Técnicas

### Backend API
✅ **REST Endpoints**: 13 rutas funcionales  
✅ **CRUD Completo**: Equipos (GET, POST, PUT, DELETE)  
✅ **Lógica de Simulación**: Goles aleatorios y cálculos  
✅ **Algoritmo de Clasificación**: Puntos > DG > GF  
✅ **Almacenamiento en Memoria**: Sin BD externa  
✅ **ES Modules**: import/export  

### Frontend Vue 3
✅ **Composition API**: setup() con ref y computed  
✅ **Ciclo de Vida**: onMounted para cargar datos  
✅ **Estado Reactivo**: Datos que se actualizan automáticamente  
✅ **Componentes Modulares**: 6 vistas separadas  
✅ **Fetch API**: Cliente HTTP custom  
✅ **Diseño Responsive**: Grid y flexbox  
✅ **Tailwind CSS**: Utility-first styling  

---

## 🔄 Flujo Completo

```
1. Usuario abre http://localhost:5173
   ↓
2. Vue carga App.vue
   ↓
3. Usuario selecciona una sección (EquiposView, GruposView, etc.)
   ↓
4. Componente hace onMounted y llama apiService.getXXX()
   ↓
5. apiService usa fetch para http://localhost:5173/api/...
   ↓
6. Vite Proxy redirige a http://localhost:3000/...
   ↓
7. Backend Express responde con JSON
   ↓
8. Vue renderiza con Tailwind CSS
   ↓
9. Usuario ve interfaz hermosa y funcional ✨
```

---

## 🚨 Troubleshooting

### El frontend no carga

**Solución**: Verifica que ambos servidores estén corriendo:

```bash
# Terminal 1: Backend
cd c:\Users\USER\Desktop\Mundial
npm run dev

# Terminal 2: Frontend
cd c:\Users\USER\Desktop\Mundial\frontend
npm run dev
```

### Las tablas no se ven después de simular

**Solución**: Recarga la página (Ctrl+R) o espera a que se refresquen los datos automáticamente.

### Los estilos Tailwind no se aplican

**Solución**: Los estilos están en `src/style.css`. Asegúrate de que el servidor Vite se reinició después de cambios.

### Error de CORS

**No debería haber CORS** porque el proxy de Vite redirige automáticamente a `http://localhost:3000`.

---

## 📝 Próximos Pasos (Opcional)

Si quieres mejorar el proyecto:

1. **Persistencia**: Cambiar de memoria a MongoDB/PostgreSQL
2. **Autenticación**: Agregar JWT para proteger endpoints
3. **Paginación**: Agregar límites a las listas
4. **Búsqueda**: Implementar búsqueda de equipos
5. **Gráficos**: Agregar Chart.js para estadísticas
6. **Testing**: Jest/Vitest para pruebas
7. **Deploy**: Vercel (frontend) y Render/Heroku (backend)

---

## 📖 Documentación Incluida

- [`README.md`](../README.md) - Documentación del Backend
- [`INSTRUCCIONES.md`](../INSTRUCCIONES.md) - Instrucciones de instalación
- [`test.http`](../test.http) - Pruebas de API
- [`frontend/README.md`](README.md) - Este archivo (Frontend)

---

## 💡 Tips

- Los goles se generan aleatoriamente entre **0-4** por equipo
- El ordenamiento de tablas es: **Puntos > Diferencia de Goles > Goles a Favor**
- Los 8 mejores terceros se calculan dinámicamente
- Toda la UI es ** 100% responsiva**
- Los colores están optimizados para accesibilidad

---

## ⚽ ¡Disfruta el Simulador del Mundial 2026! 🎉

**Desarrollado por**: GitHub Copilot  
**Fecha**: 3 de junio de 2026  
**Tecnologías**: Vue 3 + Vite + Tailwind CSS + Node.js + Express

---

Para cualquier duda, revisa los archivos source en `/src` - el código está bien comentado y documentado.
