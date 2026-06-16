#!/bin/bash
# INSTRUCCIONES DE INSTALACIÓN Y EJECUCIÓN
# Para Windows (PowerShell) o Linux/Mac

## ============================================================================
## PASO 1: INSTALAR DEPENDENCIAS
## ============================================================================

# Navega al directorio del proyecto:
cd c:\Users\USER\Desktop\Mundial

# Instala las dependencias (Express y devDependencies):
npm install

# Verifica que se instaló correctamente:
npm list


## ============================================================================
## PASO 2: EJECUTAR EL SERVIDOR (ELIGE UNA OPCIÓN)
## ============================================================================

### OPCIÓN A: Node Watch (Recomendado - Restart automático en cambios)
npm run dev

### OPCIÓN B: Comando directo de node --watch
node --watch src/app.js

### OPCIÓN C: Nodemon (Restart automático)
npm run dev:nodemon

### OPCIÓN D: Servidor normal (sin restart automático)
npm start


## ============================================================================
## PASO 3: VERIFICAR QUE EL SERVIDOR ESTÁ CORRIENDO
## ============================================================================

# El servidor debe mostrar:
# ╔════════════════════════════════════════╗
# ║  SIMULADOR MUNDIAL 2026 - API Server   ║
# ║  🚀 Servidor escuchando en puerto 3000 ║
# ║  📍 http://localhost:3000              ║
# ╚════════════════════════════════════════╝

# Si ves esto, ¡el servidor está listo para recibir requests!


## ============================================================================
## PASO 4: PROBAR ENDPOINTS
## ============================================================================

# En otra ventana de terminal, prueba los endpoints:

# Opción 1: Usar PowerShell Invoke-WebRequest
Invoke-WebRequest -Uri http://localhost:3000/equipos -UseBasicParsing | ConvertFrom-Json

# Opción 2: Usar curl (si está disponible)
curl http://localhost:3000/equipos

# Opción 3: Usar la extensión REST Client en VS Code
# - Abre el archivo "test.http"
# - Haz clic en "Send Request" sobre cada endpoint


## ============================================================================
## TROUBLESHOOTING
## ============================================================================

# Error: npm no se reconoce
# → Reinicia Visual Studio Code y PowerShell
# → Verifica que Node.js está en PATH: node --version

# Error: Puerto 3000 ya está en uso
# → Cambia el puerto con variable de entorno:
$env:PORT=3001; npm run dev

# Los partidos muestran null en goles
# → Ejecuta primero: POST /simular-fase-grupos

# El servidor se detiene al modificar archivos
# → Es normal. Usa "npm run dev" que lo reinicia automáticamente

# Error de CORS (si llamas desde otro dominio)
# → La API está configurada para JSON pero sin CORS
# → Para desarrollo local, no hay problema

## ============================================================================
## SCRIPTS DISPONIBLES (package.json)
## ============================================================================

npm start         # Ejecuta node src/app.js (una sola vez)
npm run dev       # Ejecuta node --watch src/app.js (restart automático)
npm run dev:nodemon  # Ejecuta nodemon src/app.js (restart automático)


## ============================================================================
## ENDPOINTS RÁPIDOS DE PRUEBA
## ============================================================================

## Ver todos los equipos:
GET http://localhost:3000/equipos

## Ver todos los grupos:
GET http://localhost:3000/grupos

## Ver partidos pendientes:
GET http://localhost:3000/partidos?estado=pendiente

## Simular la fase de grupos:
POST http://localhost:3000/simular-fase-grupos

## Ver tablas de posiciones:
GET http://localhost:3000/tablas-posiciones

## Ver clasificados a Ronda de 32:
GET http://localhost:3000/clasificados-ronda-32
