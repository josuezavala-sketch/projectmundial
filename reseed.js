import sqlite3Pkg from "sqlite3";
import { promisify } from "util";
import path from "path";
import { fileURLToPath } from "url";
import { equipos as equiposSeed } from "./src/data/index.js";

const sqlite3 = sqlite3Pkg.verbose();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const databasePath = path.join(__dirname, "database.sqlite3");

const db = new sqlite3.Database(databasePath);

const runAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve(this);
    });
  });

const allAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });

const getAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });

const execAsync = (sql) =>
  new Promise((resolve, reject) => {
    db.exec(sql, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });

function parseFormation(esquema) {
  const tokens = esquema.split("-").map(Number);
  const defensas = tokens[0] || 0;
  const delanteros = tokens[tokens.length - 1] || 0;
  const mediocampistas = tokens.slice(1, -1).reduce((sum, value) => sum + value, 0);
  return { defensas, mediocampistas, delanteros };
}

function getSeedFormation(index) {
  const formaciones = ["4-3-3", "4-4-2", "3-5-2", "4-2-3-1", "5-3-2"];
  return formaciones[index % formaciones.length];
}

function buildPlayers(equipo, formacion) {
  const { defensas, mediocampistas, delanteros } = parseFormation(formacion);
  const players = [];
  let numero = 1;

  players.push({
    nombre: `${equipo.codigo} Portero`,
    numero: numero++,
    posicion: "Portero"
  });

  for (let i = 1; i <= defensas; i += 1) {
    players.push({
      nombre: `${equipo.codigo} Defensa ${i}`,
      numero: numero++,
      posicion: "Defensa"
    });
  }

  for (let i = 1; i <= mediocampistas; i += 1) {
    players.push({
      nombre: `${equipo.codigo} Mediocampista ${i}`,
      numero: numero++,
      posicion: "Mediocampista"
    });
  }

  for (let i = 1; i <= delanteros; i += 1) {
    players.push({
      nombre: `${equipo.codigo} Delantero ${i}`,
      numero: numero++,
      posicion: "Delantero"
    });
  }

  return players;
}

async function seedDatabase() {
  console.log(`🌱 Iniciando seeding con ${equiposSeed.length} equipos...`);
  
  let successCount = 0;
  let errorCount = 0;

  for (const equipo of equiposSeed) {
    try {
      const formacion = getSeedFormation(equipo.id - 1);
      await runAsync(
        `INSERT INTO equipos (id, nombre, codigo, grupo, confederacion, formacion) VALUES (?, ?, ?, ?, ?, ?)`,
        [equipo.id, equipo.nombre, equipo.codigo, equipo.grupo, equipo.confederacion, formacion]
      );

      const { defensas, mediocampistas, delanteros } = parseFormation(formacion);
      await runAsync(
        `INSERT INTO formaciones (equipoId, esquema, defensas, mediocampistas, delanteros) VALUES (?, ?, ?, ?, ?)`,
        [equipo.id, formacion, defensas, mediocampistas, delanteros]
      );

      const jugadores = buildPlayers(equipo, formacion);
      for (const jugador of jugadores) {
        await runAsync(
          `INSERT INTO jugadores (equipoId, nombre, numero, posicion) VALUES (?, ?, ?, ?)`,
          [equipo.id, jugador.nombre, jugador.numero, jugador.posicion]
        );
      }

      successCount++;
      console.log(`✅ ${equipo.id}. ${equipo.nombre} - ${jugadores.length} jugadores`);
    } catch (error) {
      errorCount++;
      console.error(`❌ Error en ${equipo.nombre}:`, error.message);
    }
  }

  console.log(`\n✨ Seeding completado: ${successCount} equipos exitosos, ${errorCount} errores`);
}

async function main() {
  try {
    // Crear tablas
    console.log("📦 Creando tablas...");
    
    await execAsync(`
      CREATE TABLE IF NOT EXISTS equipos (
        id INTEGER PRIMARY KEY,
        nombre TEXT NOT NULL,
        codigo TEXT NOT NULL UNIQUE,
        grupo TEXT NOT NULL,
        confederacion TEXT NOT NULL,
        formacion TEXT NOT NULL
      );
    `);

    await execAsync(`
      CREATE TABLE IF NOT EXISTS jugadores (
        id INTEGER PRIMARY KEY,
        equipoId INTEGER NOT NULL,
        nombre TEXT NOT NULL,
        numero INTEGER NOT NULL,
        posicion TEXT NOT NULL,
        FOREIGN KEY(equipoId) REFERENCES equipos(id) ON DELETE CASCADE
      );
    `);

    await execAsync(`
      CREATE TABLE IF NOT EXISTS formaciones (
        id INTEGER PRIMARY KEY,
        equipoId INTEGER NOT NULL,
        esquema TEXT NOT NULL,
        defensas INTEGER NOT NULL,
        mediocampistas INTEGER NOT NULL,
        delanteros INTEGER NOT NULL,
        FOREIGN KEY(equipoId) REFERENCES equipos(id) ON DELETE CASCADE
      );
    `);

    // Limpiar tablas
    console.log("🧹 Limpiando datos existentes...");
    await runAsync("DELETE FROM jugadores");
    await runAsync("DELETE FROM formaciones");
    await runAsync("DELETE FROM equipos");

    // Hacer seeding
    await seedDatabase();

    // Verificar
    const equiposCount = await getAsync("SELECT COUNT(*) as count FROM equipos");
    const jugadoresCount = await getAsync("SELECT COUNT(*) as count FROM jugadores");
    
    console.log(`\n📊 Estadísticas finales:`);
    console.log(`   Equipos: ${equiposCount.count}`);
    console.log(`   Jugadores: ${jugadoresCount.count}`);

    db.close();
    console.log("\n✨ ¡Base de datos lista!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error fatal:", error);
    db.close();
    process.exit(1);
  }
}

main();
