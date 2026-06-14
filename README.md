# 🌍 API Simulador Mundial 2026

API funcional en Node.js y Express para simular el torneo del Mundial 2026 con 48 equipos distribuidos en 12 grupos.

## 📋 Especificación del Torneo

- **Equipos:** 48 equipos divididos en 12 grupos (A-L)
- **Equipos por grupo:** 4 equipos por grupo
- **Fase de Grupos:** 72 partidos (6 partidos por grupo - Round Robin)
- **Clasificación a Ronda de 32:**
  - 24 equipos: 1.º y 2.º de cada grupo (2 × 12 = 24)
  - 8 equipos: Los 8 mejores terceros lugares de toda la fase de grupos
  - **Total: 32 equipos clasificados**

## 🛠️ Instalación

### Requisitos
- Node.js 16+ instalado
- npm (incluido con Node.js)

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd c:\Users\USER\Desktop\Mundial
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Verificar instalación**
   ```bash
   npm list
   ```
   Deberías ver `express@4.18.2` en la lista.

## 🚀 Ejecutar el Proyecto

### Opción 1: Modo normal
```bash
npm start
```
Ejecuta el servidor una sola vez.

### Opción 2: Modo desarrollo (Recomendado) - Node Watch
```bash
npm run dev
```
El servidor se reinicia automáticamente cuando detecta cambios en los archivos.

### Opción 3: Modo desarrollo - Nodemon
Primero instala nodemon globalmente o como dev dependency (ya está en package.json):
```bash
npm run dev:nodemon
```

## 📁 Estructura del Proyecto

```
Mundial/
├── src/
│   ├── config/              # (Reservado para configuración futura)
│   ├── data/
│   │   └── index.js        # Estado global: equipos, grupos, partidos
│   ├── controllers/
│   │   ├── equiposController.js       # Lógica CRUD de equipos
│   │   ├── gruposController.js        # Lógica de grupos
│   │   ├── partidosController.js      # Lógica de partidos
│   │   └── simulacionController.js    # Lógica de simulación
│   ├── routes/
│   │   ├── equipos.js                 # Rutas de equipos
│   │   ├── grupos.js                  # Rutas de grupos
│   │   ├── partidos.js                # Rutas de partidos
│   │   └── simulacion.js              # Rutas de simulación
│   └── app.js              # Punto de entrada principal
├── package.json            # Configuración del proyecto
├── README.md               # Este archivo
└── .gitignore             # Archivos ignorados por Git
```

## 🔌 Endpoints disponibles

### 📍 Base URL
```
http://localhost:3000
```

### 1. **EQUIPOS** - CRUD Básico

#### GET `/equipos`
Obtiene todos los 48 equipos.
```bash
curl http://localhost:3000/equipos
```

**Respuesta:**
```json
{
  "success": true,
  "total": 48,
  "data": [
    {
      "id": 1,
      "nombre": "Uruguay",
      "grupo": "A",
      "pais": "Uruguay",
      "confederacion": "CONMEBOL"
    },
    ...
  ]
}
```

#### POST `/equipos`
Crea un nuevo equipo.
```bash
curl -X POST http://localhost:3000/equipos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Fiji",
    "grupo": "M",
    "pais": "Fiji",
    "confederacion": "OFC"
  }'
```

#### PUT `/equipos/:id`
Actualiza un equipo existente.
```bash
curl -X PUT http://localhost:3000/equipos/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Uruguay (actualizado)"}'
```

#### DELETE `/equipos/:id`
Elimina un equipo.
```bash
curl -X DELETE http://localhost:3000/equipos/1
```

---

### 2. **GRUPOS** - Visualización y Configuración

#### GET `/grupos`
Obtiene todos los 12 grupos con sus equipos.
```bash
curl http://localhost:3000/grupos
```

**Respuesta:**
```json
{
  "success": true,
  "total": 12,
  "data": [
    {
      "id": "A",
      "nombre": "Grupo A",
      "equipos": [
        {
          "id": 1,
          "nombre": "Uruguay",
          "grupo": "A",
          "pais": "Uruguay",
          "confederacion": "CONMEBOL"
        },
        ...
      ]
    },
    ...
  ]
}
```

#### GET `/grupos/:id`
Obtiene un grupo específico.
```bash
curl http://localhost:3000/grupos/A
```

#### POST `/grupos`
Actualiza la configuración de un grupo (reasignar equipos).
```bash
curl -X POST http://localhost:3000/grupos \
  -H "Content-Type: application/json" \
  -d '{
    "id": "A",
    "equipos": [1, 2, 3, 4]
  }'
```

---

### 3. **PARTIDOS** - Calendario

#### GET `/partidos`
Obtiene todos los 72 partidos de fase de grupos.
```bash
curl http://localhost:3000/partidos
```

**Respuesta:**
```json
{
  "success": true,
  "total": 72,
  "filtro": null,
  "data": [
    {
      "id": 1,
      "grupo": "A",
      "equipoLocal": {
        "id": 1,
        "nombre": "Uruguay"
      },
      "equipoVisitante": {
        "id": 2,
        "nombre": "Argentina"
      },
      "golLocal": null,
      "golVisitante": null,
      "estado": "pendiente"
    },
    ...
  ]
}
```

#### GET `/partidos?estado=pendiente`
Filtra partidos por estado.
```bash
curl http://localhost:3000/partidos?estado=pendiente
curl http://localhost:3000/partidos?estado=jugado
```

#### GET `/partidos/:id`
Obtiene un partido específico.
```bash
curl http://localhost:3000/partidos/1
```

#### GET `/partidos/grupo/:grupoId`
Obtiene los 6 partidos de un grupo específico.
```bash
curl http://localhost:3000/partidos/grupo/A
```

---

### 4. **SIMULACIÓN** - Lógica del Mundial

#### POST `/simular-fase-grupos`
Simula todos los partidos pendientes generando goles aleatorios (0-4 goles por equipo).
```bash
curl -X POST http://localhost:3000/simular-fase-grupos
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Simulación completada: 72 partidos jugados",
  "simulados": 72,
  "data": {
    "totalSimulado": 72,
    "partidosRestantes": 0
  }
}
```

#### GET `/tablas-posiciones`
Obtiene las tablas de posiciones de los 12 grupos.

Calcula dinámicamente:
- **PJ:** Partidos Jugados
- **PG:** Partidos Ganados
- **PE:** Partidos Empatados
- **PP:** Partidos Perdidos
- **GF:** Goles a Favor
- **GC:** Goles en Contra
- **DG:** Diferencia de Goles (GF - GC)
- **Pts:** Puntos (3 por victoria, 1 por empate)

Ordenamiento: **Puntos > Diferencia de Goles > Goles a Favor**

```bash
curl http://localhost:3000/tablas-posiciones
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Tablas de posiciones generadas correctamente",
  "data": {
    "A": {
      "grupoId": "A",
      "grupoPosicion": "Grupo A",
      "equipos": [
        {
          "equipoId": 1,
          "equipoNombre": "Uruguay",
          "pais": "Uruguay",
          "PJ": 3,
          "PG": 3,
          "PE": 0,
          "PP": 0,
          "GF": 9,
          "GC": 2,
          "DG": 7,
          "Pts": 9,
          "posicion": 1
        },
        ...
      ]
    },
    ...
  }
}
```

#### GET `/clasificados-ronda-32`
Obtiene los 32 equipos clasificados a Ronda de 32:
- 24 equipos: 1.º y 2.º de cada grupo
- 8 equipos: Los 8 mejores terceros lugares (ordenados por Puntos > DG > GF)

```bash
curl http://localhost:3000/clasificados-ronda-32
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Equipos clasificados a Ronda de 32 obtenidos correctamente",
  "totalClasificados": 32,
  "desglose": {
    "primerosGrupos": 12,
    "segundosGrupos": 12,
    "mejoresTerceros": 8
  },
  "data": [
    {
      "posicion": 1,
      "clasificacion": "1.º del grupo",
      "equipoId": 1,
      "equipoNombre": "Uruguay",
      "pais": "Uruguay",
      "grupo": "A",
      "PJ": 3,
      "PG": 3,
      "PE": 0,
      "PP": 0,
      "GF": 9,
      "GC": 2,
      "DG": 7,
      "Pts": 9
    },
    ...
  ]
}
```

---

## 💡 Flujo de Uso Típico

1. **Ver equipos y grupos**
   ```bash
   curl http://localhost:3000/equipos
   curl http://localhost:3000/grupos
   ```

2. **Ver calendario de partidos**
   ```bash
   curl http://localhost:3000/partidos?estado=pendiente
   ```

3. **Simular la fase de grupos**
   ```bash
   curl -X POST http://localhost:3000/simular-fase-grupos
   ```

4. **Ver tablas de posiciones**
   ```bash
   curl http://localhost:3000/tablas-posiciones
   ```

5. **Ver clasificados a Ronda de 32**
   ```bash
   curl http://localhost:3000/clasificados-ronda-32
   ```

---

## 📝 Características Técnicas

- ✅ **ES Modules**: Usa `import/export` (no CommonJS)
- ✅ **Almacenamiento en Memoria**: Sin dependencias de base de datos externa
- ✅ **Arquitectura MVC**: Controllers, Routes, y Data separados
- ✅ **Validación de Datos**: Verificación en endpoints POST y PUT
- ✅ **Algoritmo de Clasificación**: Ordena terceros por Puntos > DG > GF
- ✅ **Simulación Dinámica**: Genera goles aleatorios realistas
- ✅ **Cálculos Automáticos**: Estadísticas calculadas sobre la marcha

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'express'"
**Solución:** Ejecuta `npm install` para instalar las dependencias.

### Servidor no inicia en puerto 3000
**Solución:** Cambia el puerto en una variable de entorno:
```bash
$env:PORT=3001; npm run dev
```

### Los partidos simulados muestran `null` en goles
**Solución:** Primero ejecuta `POST /simular-fase-grupos` antes de ver los resultados.

---

## 📞 Pruebas Rápidas en VS Code

1. Instala la extensión **REST Client** (REST Client by Humao)
2. Crea un archivo `test.http` en la raíz del proyecto:

```http
### GET - Obtener todos los equipos
GET http://localhost:3000/equipos

### GET - Obtener todos los grupos
GET http://localhost:3000/grupos

### GET - Obtener partidos pendientes
GET http://localhost:3000/partidos?estado=pendiente

### POST - Simular fase de grupos
POST http://localhost:3000/simular-fase-grupos

### GET - Ver tablas de posiciones
GET http://localhost:3000/tablas-posiciones

### GET - Ver clasificados a Ronda de 32
GET http://localhost:3000/clasificados-ronda-32
```

3. Haz clic en "Send Request" sobre cada endpoint.

---

## 📄 Licencia

Proyecto educativo. Libre para modificar y distribuir.

---

**¡Disfruta simulando el Mundial 2026! ⚽🌍**
