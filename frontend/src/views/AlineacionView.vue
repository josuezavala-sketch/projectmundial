<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-4xl font-bold text-world-blue">🎯 Alineación</h1>
        <p class="text-gray-600 mt-2 max-w-2xl">Selecciona un equipo y elige su esquema para ver la alineación en cancha y guardar la formación.</p>
      </div>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="card bg-slate-50">Equipos disponibles: <span class="font-semibold">{{ equipos.length }}</span></div>
        <div class="card bg-slate-50">Formaciones: <span class="font-semibold">{{ formationOptions.length }}</span></div>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
      <div class="card space-y-6">
        <div class="space-y-3">
          <label class="block text-sm font-semibold text-gray-700">Equipo</label>
          <select
            v-model="selectedTeamId"
            class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-gray-800 shadow-sm focus:border-world-blue focus:outline-none focus:ring-2 focus:ring-world-blue/20"
          >
            <option value="" disabled>Selecciona un equipo</option>
            <option v-for="equipo in equipos" :key="equipo.id" :value="equipo.id">
              {{ equipo.nombre }} ({{ equipo.codigo }})
            </option>
          </select>
        </div>

        <div class="space-y-3">
          <label class="block text-sm font-semibold text-gray-700">Formación</label>
          <div class="grid gap-2 sm:grid-cols-2">
            <button
              v-for="opcion in formationOptions"
              :key="opcion"
              @click="selectedFormation = opcion"
              :class="[
                'rounded-2xl border px-4 py-3 text-left font-semibold transition',
                selectedFormation === opcion
                  ? 'border-world-blue bg-world-blue text-white shadow-lg'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-world-blue hover:bg-slate-50'
              ]"
              type="button"
            >
              {{ opcion }}
            </button>
          </div>
        </div>

        <div class="space-y-3">
          <button
            @click="guardarFormacion"
            :disabled="!selectedTeam || guardando"
            class="btn-success w-full disabled:opacity-50 disabled:cursor-not-allowed"
            type="button"
          >
            {{ guardando ? 'Guardando...' : 'Guardar formación en el equipo' }}
          </button>
          <button
            v-if="selectedTeam"
            @click="resetFormacion"
            class="btn-secondary w-full"
            type="button"
          >
            Restablecer formación original
          </button>
        </div>

        <div class="space-y-2 text-sm text-gray-600">
          <p>Si el equipo tiene jugadores registrados, la alineación se genera automáticamente con los titulares que mejor encajan por posición.</p>
          <p>Si aún no tiene suficientes jugadores, se mostrarán marcadores de posición para completar el once inicial.</p>
        </div>

        <div v-if="message" class="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">{{ message }}</div>
        <div v-if="error" class="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{{ error }}</div>
      </div>

      <div class="card p-6">
        <div v-if="selectedTeam">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="text-3xl font-bold text-world-blue">{{ selectedTeam.nombre }}</h2>
              <p class="text-sm text-gray-500">{{ selectedTeam.confederacion }} · Grupo {{ selectedTeam.grupo }}</p>
            </div>
            <span class="badge badge-gold">{{ currentFormation }}</span>
          </div>

          <div class="mt-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-inner">
            <div class="relative mx-auto mb-6 h-[520px] max-w-[560px] overflow-hidden rounded-[2rem] px-4 py-6 shadow-lg field-container">
              <div class="field">
                <!-- delanteros -->
                <div v-for="(player, i) in lineForwards" :key="`fwd-${i}`" :style="playerStyle(i, lineForwards.length, 18)" class="player-marker">
                  <div class="num">{{ player.numero }}</div>
                  <div class="name">{{ player.nombre }}</div>
                </div>

                <!-- mediocampo -->
                <div v-for="(player, i) in lineMidfield" :key="`mid-${i}`" :style="playerStyle(i, lineMidfield.length, 42)" class="player-marker">
                  <div class="num">{{ player.numero }}</div>
                  <div class="name">{{ player.nombre }}</div>
                </div>

                <!-- defensa -->
                <div v-for="(player, i) in lineDefense" :key="`def-${i}`" :style="playerStyle(i, lineDefense.length, 66)" class="player-marker">
                  <div class="num">{{ player.numero }}</div>
                  <div class="name">{{ player.nombre }}</div>
                </div>

                <!-- portero -->
                <div v-for="(player, i) in lineKeeper" :key="`gk-${i}`" :style="playerStyle(i, 1, 88)" class="player-marker gk">
                  <div class="num">{{ player.numero }}</div>
                  <div class="name">{{ player.nombre }}</div>
                </div>
              </div>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <div class="rounded-3xl border border-slate-200 bg-white p-4">
                <h3 class="mb-3 text-lg font-semibold text-world-blue">Titulares</h3>
                <ul class="space-y-3">
                  <li
                    v-for="player in startingPlayers"
                    :key="player.id || player.key"
                    class="rounded-2xl border border-slate-200 bg-slate-50 p-3"
                  >
                    <div class="flex items-center justify-between gap-3">
                      <div>
                        <p class="font-semibold">{{ player.nombre }}</p>
                        <p class="text-xs text-gray-500">{{ player.posicion }}</p>
                      </div>
                      <span class="text-sm text-gray-600">#{{ player.numero }}</span>
                    </div>
                  </li>
                </ul>
              </div>
              <div class="rounded-3xl border border-slate-200 bg-white p-4">
                <h3 class="mb-3 text-lg font-semibold text-world-blue">Suplentes</h3>
                <ul class="space-y-3">
                  <li
                    v-for="jugador in benchPlayers"
                    :key="jugador.id"
                    class="rounded-2xl border border-slate-200 bg-slate-50 p-3"
                  >
                    <div class="flex items-center justify-between gap-3">
                      <div>
                        <p class="font-semibold">{{ jugador.nombre }}</p>
                        <p class="text-xs text-gray-500">{{ jugador.posicion }}</p>
                      </div>
                      <span class="text-sm text-gray-600">#{{ jugador.numero }}</span>
                    </div>
                  </li>
                  <li v-if="benchPlayers.length === 0" class="text-sm text-gray-500">No hay suplentes registrados.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-center py-12 text-gray-500">Selecciona un equipo para activar la alineación.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { apiService } from '../services/api.js'

const equipos = ref([])
const selectedTeamId = ref('')
const selectedFormation = ref('4-3-3')
const guardando = ref(false)
const cargando = ref(true)
const error = ref(null)
const message = ref(null)

const formationOptions = ['4-3-3', '4-4-2', '3-5-2', '4-2-3-1', '5-3-2']

const selectedTeam = computed(() => equipos.value.find((equipo) => equipo.id === selectedTeamId.value) || null)

const currentFormation = computed(() => {
  if (selectedTeam.value) {
    return selectedFormation.value || selectedTeam.value.formacionDetalle?.esquema || selectedTeam.value.formacion || '4-3-3'
  }
  return selectedFormation.value
})

watch(selectedTeam, (team) => {
  if (team) {
    selectedFormation.value = team.formacionDetalle?.esquema || team.formacion || '4-3-3'
    message.value = null
    error.value = null
  }
})

function parseFormation(esquema) {
  const tokens = esquema.split('-').map(Number)
  const defensas = tokens[0] || 0
  const delanteros = tokens[tokens.length - 1] || 0
  const mediocampistas = tokens.slice(1, -1).reduce((sum, value) => sum + value, 0)
  return { defensas, mediocampistas, delanteros }
}

const formationTotals = computed(() => parseFormation(currentFormation.value))

const playersByRole = computed(() => {
  if (!selectedTeam.value) return { GK: [], DEF: [], MID: [], FWD: [] }
  const buckets = { GK: [], DEF: [], MID: [], FWD: [] }
  const mapping = {
    Portero: 'GK',
    Defensa: 'DEF',
    Mediocampista: 'MID',
    Delantero: 'FWD'
  }

  selectedTeam.value.jugadores?.forEach((jugador) => {
    const key = mapping[jugador.posicion] || 'MID'
    buckets[key].push(jugador)
  })

  return buckets
})

const lineKeeper = computed(() => {
  const player = playersByRole.value.GK[0]
  return player ? [player] : [{ nombre: 'Portero', numero: '--', posicion: 'Portero' }]
})

const lineDefense = computed(() => {
  const count = formationTotals.value.defensas || 4
  const defenders = playersByRole.value.DEF.slice(0, count)
  return Array.from({ length: count }, (_, index) => defenders[index] || { nombre: `Defensa ${index + 1}`, numero: '--', posicion: 'Defensa' })
})

const lineMidfield = computed(() => {
  const count = formationTotals.value.mediocampistas || 3
  const midfielders = playersByRole.value.MID.slice(0, count)
  return Array.from({ length: count }, (_, index) => midfielders[index] || { nombre: `Mediocampista ${index + 1}`, numero: '--', posicion: 'Mediocampista' })
})

const lineForwards = computed(() => {
  const count = formationTotals.value.delanteros || 3
  const forwards = playersByRole.value.FWD.slice(0, count)
  return Array.from({ length: count }, (_, index) => forwards[index] || { nombre: `Delantero ${index + 1}`, numero: '--', posicion: 'Delantero' })
})

const startingPlayers = computed(() => {
  return [...lineKeeper.value, ...lineDefense.value, ...lineMidfield.value, ...lineForwards.value]
})

const benchPlayers = computed(() => {
  if (!selectedTeam.value) return []
  const starters = new Set(startingPlayers.value.map((player) => player.nombre))
  return selectedTeam.value.jugadores?.filter((jugador) => !starters.has(jugador.nombre)) || []
})

async function cargarEquipos() {
  try {
    const response = await apiService.getEquipos()
    equipos.value = response.data || []
  } catch (err) {
    error.value = 'No se pudieron cargar los equipos'
    console.error(err)
  } finally {
    cargando.value = false
  }
}

async function guardarFormacion() {
  if (!selectedTeam.value) return
  guardando.value = true
  message.value = null
  error.value = null

  try {
    const response = await apiService.updateEquipo(selectedTeam.value.id, {
      formacion: currentFormation.value
    })

    if (response?.success) {
      const updated = response.data
      const index = equipos.value.findIndex((item) => item.id === updated.id)
      if (index !== -1) {
        equipos.value[index] = updated
      }
      message.value = 'Formación guardada correctamente.'
    } else {
      error.value = response?.message || 'No se pudo guardar la formación.'
    }
  } catch (err) {
    error.value = 'Error al guardar la formación.'
    console.error(err)
  } finally {
    guardando.value = false
  }
}

function resetFormacion() {
  if (!selectedTeam.value) return
  selectedFormation.value = selectedTeam.value.formacionDetalle?.esquema || selectedTeam.value.formacion || '4-3-3'
  message.value = 'Formación restablecida al valor original.'
  error.value = null
}

onMounted(cargarEquipos)

function playerStyle(index, total, y) {
  const leftPercent = total > 1 ? ((index + 1) / (total + 1)) * 100 : 50
  return {
    position: 'absolute',
    left: `calc(${leftPercent}% - 34px)`,
    top: `${y}%`,
    transform: 'translateY(-50%)',
    width: '68px'
  }
}
</script>
<style scoped>
.player-card {
  min-width: 120px;
  max-width: 140px;
  border: 1px solid rgba(148, 163, 184, 0.35);
  border-radius: 1.5rem;
  background: rgba(255, 255, 255, 0.92);
  padding: 1rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
}

.player-card-gk {
  min-width: 180px;
  max-width: 220px;
  background: rgba(249, 250, 251, 0.98);
}

.field-container .field {
  position: relative;
  height: 100%;
  width: 100%;
  background: linear-gradient(180deg,#2f9e44,#2bb673);
  border-radius: 1rem;
  box-shadow: inset 0 0 40px rgba(0,0,0,0.15);
  overflow: hidden;
}
.player-marker {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
  color: white;
}
.player-marker .num {
  width: 44px;
  height: 44px;
  border-radius: 9999px;
  background: rgba(255,255,255,0.95);
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}
.player-marker .name {
  font-size: 11px;
  white-space: nowrap;
  max-width: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.player-marker.gk .num { background: #fde68a }

</style>
