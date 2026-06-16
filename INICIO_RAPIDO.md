# ⚽ INICIO RÁPIDO - Simulador Mundial 2026

## ✅ Estado Actual

**Los servidores YA ESTÁN CORRIENDO:**
- ✅ Backend: http://localhost:3000
- ✅ Frontend: http://localhost:5173

---

## 🚀 Acceder Ahora Mismo

### 1. Abre tu navegador
```
http://localhost:5173
```

### 2. Verás esta interfaz:
```
⚽ Mundial 2026 Simulator
[👥 Equipos] [🏆 Grupos] [📅 Partidos] [⚡ Simular] [📊 Tablas] [✅ Clasificados]
```

### 3. Haz clic en los botones para explorar

---

## 📊 Flujo Recomendado

### Primero: Explora
```
👥 Equipos       → Ver los 48 equipos
↓
🏆 Grupos        → Ver los 12 grupos de 4 equipos
↓
📅 Partidos      → Ver el calendario de 72 partidos pendientes
```

### Luego: Simula
```
⚡ Simular       → Click en "▶️ Simular Fase de Grupos"
↓
Espera (es rápido)
```

### Finalmente: Analiza Resultados
```
📊 Tablas        → Ver tablas de posiciones de 12 grupos
↓
✅ Clasificados  → Ver 32 equipos para Ronda de 32
```

---

## 🎯 Qué Puedes Hacer

✅ **Ver 48 equipos** con su información  
✅ **Explorar 12 grupos** de 4 equipos  
✅ **Visualizar 72 partidos** de fase de grupos  
✅ **Simular goles** automáticamente (0-4 aleatorio)  
✅ **Ver tablas** de posiciones calculadas dinámicamente  
✅ **Clasificados a Ronda 32**:
   - 12 primeros lugares
   - 12 segundos lugares
   - 8 mejores terceros

---

## 💡 Ejemplos de Uso

### Ver todos los equipos
1. Abre http://localhost:5173
2. Haz clic en **👥 Equipos**
3. Ves los 48 equipos en tarjetas bonitas

### Ver un grupo específico
1. Haz clic en **🏆 Grupos**
2. Ves los 12 grupos (A-L) con 4 equipos cada uno
3. Nota los badges: Oro (1.º), Plata (2.º), Bronce (3.º), Gris (4.º)

### Filtrar partidos
1. Haz clic en **📅 Partidos**
2. Usa los filtros:
   - **Todos** (72 partidos)
   - **Pendientes** (antes de simular)
   - **Jugados** (después de simular)

### Simular la fase
1. Haz clic en **⚡ Simular**
2. Verás 3 boxes informativos
3. Haz clic en el botón azul **▶️ Simular Fase de Grupos**
4. Aparecerá un box verde con el resultado

### Ver resultados
1. Haz clic en **📊 Tablas**
2. Ves las 12 tablas de grupos con:
   - Posición, Equipo, PJ, PG, PE, PP, GF, GC, DG, Puntos
3. Primero y segundo están destacados en amarillo

4. Haz clic en **✅ Clasificados**
5. Ves los 32 equipos clasificados con badges de oro/plata/bronce

---

## 🔍 Detalles Técnicos

### Backend (Node.js + Express)
- Porta: 3000
- Datos: En memoria (48 equipos, 12 grupos, 72 partidos)
- Endpoints: 13 rutas REST
- Simulación: Goles 0-4 aleatorios por equipo

### Frontend (Vue 3 + Tailwind)
- Puerto: 5173
- Framework: Vue 3 con Composition API
- Estilos: Tailwind CSS (responsive)
- Cliente HTTP: Fetch API nativa

### Proxy
- Vite redirige `/api` a `http://localhost:3000`
- No hay problemas de CORS

---

## 🎨 Diseño

- ✨ Interfaz moderna y limpia
- 🎯 Colores del mundial (azul, oro, verde)
- 📱 100% responsive (desktop, tablet, móvil)
- ⚡ Animaciones suaves
- 🏆 Tablas profesionales

---

## 📋 Documentación Disponible

Si necesitas más detalles, revisa:

- **`GUIA_COMPLETA.md`** - Guía detallada del proyecto completo
- **`ESTRUCTURA.md`** - Árbol de carpetas y funciones
- **`README.md`** - Documentación del backend
- **`frontend/README.md`** - Documentación del frontend
- **`INSTRUCCIONES.md`** - Instalación y setup

---

## 🆘 ¿Algo no funciona?

### El frontend no carga
**Solución**: Verifica que Vite esté corriendo:
```bash
cd c:\Users\USER\Desktop\Mundial\frontend
npm run dev
```

### No veo datos después de simular
**Solución**: Recarga la página (Ctrl+R)

### Los estilos ven raro
**Solución**: Los estilos Tailwind están en `frontend/src/style.css`

### Error de conexión API
**Solución**: Asegúrate que el backend esté corriendo:
```bash
cd c:\Users\USER\Desktop\Mundial
npm run dev
```

---

## 🚀 Pasos para Correr Nuevamente

Si cierras los terminales y quieres reiniciar:

### Terminal 1 - Backend
```bash
cd c:\Users\USER\Desktop\Mundial
npm run dev
```

### Terminal 2 - Frontend
```bash
cd c:\Users\USER\Desktop\Mundial\frontend
npm run dev
```

### Luego:
```
Abre http://localhost:5173 en tu navegador
```

---

## ⚽ ¡Disfruta!

El simulador tiene:
- ✅ 48 equipos reales del Mundial 2026
- ✅ 72 partidos en Round Robin
- ✅ Simulación realista de goles
- ✅ Cálculos automáticos de tablas
- ✅ Algoritmo correcto de clasificación
- ✅ UI hermosa con Tailwind CSS
- ✅ 100% responsive

**Ahora tienes un simulador del Mundial 2026 funcional y listo para usar.**

---

**Hecho con ❤️ por GitHub Copilot**  
**Fecha**: 3 de junio de 2026
