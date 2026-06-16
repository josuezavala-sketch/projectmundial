import sqlite3Pkg from "sqlite3";
import { promisify } from "util";
import path from "path";
import { fileURLToPath } from "url";
import { equipos as equiposSeed } from "./data/index.js";

const sqlite3 = sqlite3Pkg.verbose();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const databasePath = path.join(__dirname, "..", "database.sqlite3");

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
  for (const equipo of equiposSeed) {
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
  }
}

async function initializeDatabase() {
  await execAsync("PRAGMA foreign_keys = ON;");

  await execAsync(`
    CREATE TABLE IF NOT EXISTS equipos (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL,
      codigo TEXT NOT NULL,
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

  const row = await getAsync("SELECT COUNT(*) AS count FROM equipos");
  if (!row || row.count === 0) {
    await seedDatabase();
  }
}

await initializeDatabase();

export async function getAllEquiposFromDb() {
  const equipos = await allAsync(`SELECT * FROM equipos ORDER BY grupo, id`);
  const jugadores = await allAsync(`SELECT * FROM jugadores ORDER BY equipoId, numero`);
  const formaciones = await allAsync(`SELECT * FROM formaciones`);

  return equipos.map(equipo => ({
    ...equipo,
    jugadores: jugadores.filter(j => j.equipoId === equipo.id),
    formacionDetalle: formaciones.find(f => f.equipoId === equipo.id) || null
  }));
}

export async function getEquipoByIdFromDb(id) {
  const equipo = await getAsync(`SELECT * FROM equipos WHERE id = ?`, [id]);
  if (!equipo) return null;
  const jugadores = await allAsync(`SELECT * FROM jugadores WHERE equipoId = ? ORDER BY numero`, [id]);
  const formacionDetalle = await getAsync(`SELECT * FROM formaciones WHERE equipoId = ?`, [id]);
  return {
    ...equipo,
    jugadores,
    formacionDetalle: formacionDetalle || null
  };
}

export async function getEquiposByIds(ids) {
  if (!ids || ids.length === 0) return [];
  const placeholders = ids.map(() => "?").join(",");
  const equipos = await allAsync(`SELECT * FROM equipos WHERE id IN (${placeholders}) ORDER BY grupo, id`, ids);
  const jugadores = await allAsync(`SELECT * FROM jugadores WHERE equipoId IN (${placeholders}) ORDER BY equipoId, numero`, ids);
  const formaciones = await allAsync(`SELECT * FROM formaciones WHERE equipoId IN (${placeholders})`, ids);

  return equipos.map(equipo => ({
    ...equipo,
    jugadores: jugadores.filter(j => j.equipoId === equipo.id),
    formacionDetalle: formaciones.find(f => f.equipoId === equipo.id) || null
  }));
}

export async function createEquipoInDb({ nombre, codigo, grupo, confederacion, formacion = "4-3-3" }, jugadores = []) {
  const result = await runAsync(`
    INSERT INTO equipos (nombre, codigo, grupo, confederacion, formacion)
    VALUES (?, ?, ?, ?, ?)
  `, [nombre, codigo || nombre.substring(0, 3).toUpperCase(), grupo, confederacion, formacion]);
  const nuevoId = result.lastID;

  const { defensas, mediocampistas, delanteros } = parseFormation(formacion);
  await runAsync(`
    INSERT INTO formaciones (equipoId, esquema, defensas, mediocampistas, delanteros)
    VALUES (?, ?, ?, ?, ?)
  `, [nuevoId, formacion, defensas, mediocampistas, delanteros]);

  for (const jugador of jugadores) {
    await runAsync(`
      INSERT INTO jugadores (equipoId, nombre, numero, posicion)
      VALUES (?, ?, ?, ?)
    `, [nuevoId, jugador.nombre, jugador.numero, jugador.posicion]);
  }

  return getEquipoByIdFromDb(nuevoId);
}

export async function updateEquipoInDb(id, fields = {}, jugadores = null) {
  const allowedFields = ["nombre", "codigo", "grupo", "confederacion", "formacion"];
  const updates = [];
  const values = [];

  for (const key of allowedFields) {
    if (fields[key] !== undefined) {
      updates.push(`${key} = ?`);
      values.push(fields[key]);
    }
  }

  if (updates.length > 0) {
    values.push(id);
    await runAsync(`UPDATE equipos SET ${updates.join(", ")} WHERE id = ?`, values);
  }

  if (fields.formacion) {
    const { defensas, mediocampistas, delanteros } = parseFormation(fields.formacion);
    await runAsync(`
      UPDATE formaciones SET esquema = ?, defensas = ?, mediocampistas = ?, delanteros = ?
      WHERE equipoId = ?
    `, [fields.formacion, defensas, mediocampistas, delanteros, id]);
  }

  if (Array.isArray(jugadores)) {
    await runAsync(`DELETE FROM jugadores WHERE equipoId = ?`, [id]);
    for (const jugador of jugadores) {
      await runAsync(
        `INSERT INTO jugadores (equipoId, nombre, numero, posicion) VALUES (?, ?, ?, ?)`,
        [id, jugador.nombre, jugador.numero, jugador.posicion]
      );
    }
  }

  return getEquipoByIdFromDb(id);
}

export async function deleteEquipoFromDb(id) {
  const equipo = await getEquipoByIdFromDb(id);
  if (!equipo) return null;
  await runAsync(`DELETE FROM equipos WHERE id = ?`, [id]);
  return equipo;
}

export default db;
