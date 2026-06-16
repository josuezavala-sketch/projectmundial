<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h1 class="text-4xl font-bold text-world-blue">⚡ Simulación - Bracket</h1>
      <div class="flex items-center gap-3">
        <button
          @click="simular"
          :disabled="simulando"
          class="btn-success disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ simulando ? 'Simulando...' : '▶️ Simular' }}
        </button>
        <button @click="resetBracket" class="btn bg-white/10 text-white">🔁 Reset</button>
      </div>
    </div>

    <LoadingSpinner v-if="simulando" message="Generando bracket..." />

    <div v-if="error" class="card bg-world-red text-white">
      <p class="text-lg">❌ Error: {{ error }}</p>
    </div>

    <div class="mt-6 overflow-x-auto">
      <div class="bracket-container">
        <div class="bracket-side">
          <div class="round">
            <h4 class="round-title">Round of 16</h4>
            <div v-for="(slot, idx) in leftRoundOf16" :key="`l16-${idx}`" class="slot">
                <select v-model="leftRoundOf16[idx]" class="slot-select">
                  <option :value="null">— Seleccionar —</option>
                  <option v-for="e in equiposList" :key="e.id" :value="e.id">{{ e.nombre }}</option>
                </select>
                <div v-if="getRoundScore('left', idx)" class="text-xs text-gray-300 mt-1">{{ getRoundScore('left', idx) }}</div>
            </div>
          </div>

          <div class="round">
            <h4 class="round-title">Quarterfinals</h4>
            <div v-for="(slot, idx) in leftQuarter" :key="`lq-${idx}`" class="slot">
              <div class="slot-label">{{ getEquipoNombre(slot) }} <span class="text-sm text-gray-300">{{ getQuarterScore('left', idx) }}</span></div>
            </div>
          </div>
        </div>

        <div class="bracket-center">
          <div class="semi">
            <h4 class="round-title">Semifinal</h4>
            <div class="slot center-slot">{{ getEquipoNombre(semiLeft) }}</div>
            <div class="slot center-slot">{{ getEquipoNombre(semiRight) }}</div>
          </div>

          <div class="final">
            <div class="champion-box">
              <div class="label">CHAMPION</div>
              <div class="team">{{ getEquipoNombre(champion) }}</div>
              <div v-if="getFinalScore()" class="text-sm text-gray-200 mt-1">{{ getFinalScore() }}</div>
            </div>
          </div>

          <div class="semi">
            <h4 class="round-title">Semifinal</h4>
            <div class="slot center-slot">{{ getEquipoNombre(semiRight) }}</div>
            <div class="slot center-slot">{{ getEquipoNombre(semiLeft) }}</div>
          </div>
        </div>

        <div class="bracket-side">
          <div class="round">
            <h4 class="round-title">Quarterfinals</h4>
            <div v-for="(slot, idx) in rightQuarter" :key="`rq-${idx}`" class="slot">
              <div class="slot-label">{{ getEquipoNombre(slot) }} <span class="text-sm text-gray-300">{{ getQuarterScore('right', idx) }}</span></div>
            </div>
          </div>
          <div class="round">
            <h4 class="round-title">Round of 16</h4>
            <div v-for="(slot, idx) in rightRoundOf16" :key="`r16-${idx}`" class="slot">
              <select v-model="rightRoundOf16[idx]" class="slot-select">
                <option :value="null">— Seleccionar —</option>
                <option v-for="e in equiposList" :key="e.id" :value="e.id">{{ e.nombre }}</option>
              </select>
              <div v-if="getRoundScore('right', idx)" class="text-xs text-gray-300 mt-1">{{ getRoundScore('right', idx) }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="selectedMatch" class="my-6">
      <h2 class="text-2xl font-bold text-world-blue mb-4">👀 Partido jugable</h2>
      <MatchView :match="selectedMatch" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { apiService } from '../services/api.js'
import { onMounted } from 'vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import MatchView from '../components/MatchView.vue'

const simulando = ref(false)
const resultado = ref(null)
const error = ref(null)
const selectedMatch = ref(null)
const equiposList = ref([])
const selectedHomeId = ref(null)
const selectedAwayId = ref(null)
// bracket state
const leftRoundOf16 = ref(Array.from({ length: 8 }, () => null))
const rightRoundOf16 = ref(Array.from({ length: 8 }, () => null))
const leftQuarter = ref(Array.from({ length: 4 }, () => null))
const rightQuarter = ref(Array.from({ length: 4 }, () => null))
const semiLeft = ref(null)
const semiRight = ref(null)
const champion = ref(null)

// resultados (scores)
const leftRoundResults = ref(Array.from({ length: 4 }, () => null)) // 4 matches per side
const rightRoundResults = ref(Array.from({ length: 4 }, () => null))
const leftQuarterResults = ref(Array.from({ length: 4 }, () => null))
const rightQuarterResults = ref(Array.from({ length: 4 }, () => null))
const semiResult = ref(null)
const finalResult = ref(null)

const simular = async () => {
  simulando.value = true
  error.value = null
  resultado.value = null

  try {
    // Simular el bracket localmente usando los equipos seleccionados
    await simulateBracket()
    resultado.value = { message: 'Bracket simulado localmente' }
  } catch (err) {
    error.value = 'Error al simular el bracket'
    console.error(err)
  } finally {
    simulando.value = false
  }
}

function simulateMatch(aId, bId) {
  if (!aId && !bId) return null
  if (!aId) return bId
  if (!bId) return aId
  const a = equiposList.value.find(e => String(e.id) === String(aId))
  const b = equiposList.value.find(e => String(e.id) === String(bId))
  // simple random score 0-4
  const aGoals = Math.floor(Math.random() * 5)
  const bGoals = Math.floor(Math.random() * 5)
  let winner = null
  if (aGoals > bGoals) winner = aId
  else if (bGoals > aGoals) winner = bId
  else winner = Math.random() < 0.5 ? aId : bId
  return { winnerId: winner, aGoals, bGoals }
}

async function simulateBracket() {
  // cuartos izquierda (ganadores de Round of 16)
  for (let i = 0; i < 4; i++) {
    const a = leftRoundOf16.value[2 * i]
    const b = leftRoundOf16.value[2 * i + 1]
    const res = simulateMatch(a, b)
    leftRoundResults.value[i] = { a, b, aGoals: res?.aGoals ?? null, bGoals: res?.bGoals ?? null, winner: res?.winnerId ?? null }
    leftQuarter.value[i] = res?.winnerId ?? null
  }
  // cuartos derecha
  for (let i = 0; i < 4; i++) {
    const a = rightRoundOf16.value[2 * i]
    const b = rightRoundOf16.value[2 * i + 1]
    const res = simulateMatch(a, b)
    rightRoundResults.value[i] = { a, b, aGoals: res?.aGoals ?? null, bGoals: res?.bGoals ?? null, winner: res?.winnerId ?? null }
    rightQuarter.value[i] = res?.winnerId ?? null
  }

  // cuartos -> simular partidos de cuartos para producir semifinalistas
  // usamos pares (0 vs 1) para generar semiLeft
  const ql0 = simulateMatch(leftQuarter.value[0], leftQuarter.value[1])
  leftQuarterResults.value[0] = { a: leftQuarter.value[0], b: leftQuarter.value[1], aGoals: ql0?.aGoals ?? null, bGoals: ql0?.bGoals ?? null, winner: ql0?.winnerId ?? null }
  semiLeft.value = ql0?.winnerId ?? null

  const qr0 = simulateMatch(rightQuarter.value[0], rightQuarter.value[1])
  rightQuarterResults.value[0] = { a: rightQuarter.value[0], b: rightQuarter.value[1], aGoals: qr0?.aGoals ?? null, bGoals: qr0?.bGoals ?? null, winner: qr0?.winnerId ?? null }
  semiRight.value = qr0?.winnerId ?? null

  // final
  const f = simulateMatch(semiLeft.value, semiRight.value)
  finalResult.value = { a: semiLeft.value, b: semiRight.value, aGoals: f?.aGoals ?? null, bGoals: f?.bGoals ?? null, winner: f?.winnerId ?? null }
  champion.value = f?.winnerId ?? null

  // abrir el partido final como partido jugable
  if (finalResult.value && finalResult.value.a && finalResult.value.b) {
    const home = equiposList.value.find(e => String(e.id) === String(finalResult.value.a))
    const away = equiposList.value.find(e => String(e.id) === String(finalResult.value.b))
    if (home && away) selectedMatch.value = { home, away, result: finalResult.value }
  }
}

async function openDemoMatch() {
  // si ya cargamos la lista, abrir con las selecciones, si no, cargar y abrir
  if (equiposList.value.length === 0) {
    await loadEquipos()
  }
  const home = equiposList.value.find(e => String(e.id) === String(selectedHomeId.value)) || equiposList.value[0]
  let away = equiposList.value.find(e => String(e.id) === String(selectedAwayId.value)) || equiposList.value[1]
  if (!away || away.id === home.id) {
    away = equiposList.value.find(e => e.id !== home.id) || home
  }
  if (!home || !away) {
    error.value = 'No hay suficientes equipos para mostrar el partido.'
    return
  }
  selectedMatch.value = { home, away }
}

async function loadEquipos() {
  try {
    const resp = await apiService.getEquipos()
    equiposList.value = resp && resp.data ? resp.data : []
    if (equiposList.value.length > 0) {
      selectedHomeId.value = equiposList.value[0].id
      selectedAwayId.value = equiposList.value.length > 1 ? equiposList.value[1].id : equiposList.value[0].id
    }
  } catch (err) {
    console.error(err)
    error.value = 'No se pudieron cargar los equipos.'
  }
}

onMounted(() => {
  loadEquipos()
  resetBracket()
})

function getEquipoNombre(id) {
  if (!id) return '—'
  const e = equiposList.value.find((x) => String(x.id) === String(id))
  return e ? e.nombre : '—'
}

function getRoundScore(side, idx) {
  const matchIndex = Math.floor(idx / 2)
  const res = side === 'left' ? leftRoundResults.value[matchIndex] : rightRoundResults.value[matchIndex]
  if (!res) return ''
  return `${res.aGoals ?? '-'} - ${res.bGoals ?? '-'}`
}

function getQuarterScore(side, idx) {
  const res = side === 'left' ? leftQuarterResults.value[idx] : rightQuarterResults.value[idx]
  if (!res) return ''
  return `${res.aGoals ?? '-'} - ${res.bGoals ?? '-'}`
}

function getFinalScore() {
  if (!finalResult.value) return ''
  return `${finalResult.value.aGoals ?? '-'} - ${finalResult.value.bGoals ?? '-'}`
}

function resetBracket() {
  leftRoundOf16.value = Array.from({ length: 8 }, () => null)
  rightRoundOf16.value = Array.from({ length: 8 }, () => null)
  leftQuarter.value = Array.from({ length: 4 }, () => null)
  rightQuarter.value = Array.from({ length: 4 }, () => null)
  semiLeft.value = null
  semiRight.value = null
  champion.value = null
}
</script>

<style scoped>
.bracket-container {
  display: flex;
  gap: 2rem;
  align-items: stretch;
  padding: 1rem 0;
}
.bracket-side {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 220px;
}
.round {
  background: rgba(255,255,255,0.03);
  padding: 0.75rem;
  border-radius: 0.75rem;
}
.round-title { font-weight: 700; margin-bottom: 0.5rem; }
.slot { margin-bottom: 0.5rem; }
.slot-select { width: 100%; padding: 0.5rem; border-radius: 0.5rem; }
.slot-label { padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 0.5rem; }
.bracket-center { display: flex; flex-direction: column; gap: 1.5rem; align-items: center; min-width: 280px; }
.semi { display: flex; flex-direction: column; gap: 0.5rem; align-items: center; }
.center-slot { padding: 0.5rem 1rem; background: rgba(255,255,255,0.03); border-radius: 0.5rem; min-width: 180px; text-align: center }
.final { display:flex; align-items:center; justify-content:center; }
.champion-box { background: #5b214b; color: white; padding: 1rem 1.5rem; border-radius: 0.5rem; text-align:center }
.champion-box .label { font-size: 0.75rem; opacity: 0.85 }
.champion-box .team { font-weight: 700; font-size: 1.25rem; margin-top: 0.25rem }

</style>
