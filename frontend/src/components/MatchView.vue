<template>
  <div class="match-container">
    <div class="match-header">
      <div class="header-left">
        <div class="team-crest">{{ match.home.codigo || match.home.name?.charAt(0) }}</div>
        <div class="team-info">
          <div class="team-name">{{ match.home.nombre || match.home.name }}</div>
          <div class="team-code">{{ match.home.codigo || '' }}</div>
        </div>
      </div>

      <div class="header-center">
        <div class="scoreboard">
          <div class="score">{{ score.home }}</div>
          <div class="separator">-</div>
          <div class="score">{{ score.away }}</div>
        </div>
        <div class="match-time">{{ formattedTime }}</div>
      </div>

      <div class="header-right">
        <div class="team-info right">
          <div class="team-name">{{ match.away.nombre || match.away.name }}</div>
          <div class="team-code">{{ match.away.codigo || '' }}</div>
        </div>
        <div class="team-crest">{{ match.away.codigo || match.away.name?.charAt(0) }}</div>
      </div>
    </div>

    <div class="pitch" ref="pitch" @click="togglePlay">
      <div class="ball" :style="ballStyle"></div>
      <div
        v-for="p in players"
        :key="p.id"
        class="player"
        :style="playerStyle(p)"
        :title="p.name"
      >
        <div class="dot" :class="p.team === 'home' ? 'home' : 'away'">{{ p.number }}</div>
      </div>
    </div>

    <div class="match-controls">
      <button class="btn" @click.stop="togglePlay">{{ playing ? '⏸ Pausar' : '▶️ Jugar' }}</button>
      <div class="time">{{ formattedTime }}</div>
      <button class="btn" @click.stop="resetMatch">🔁 Reiniciar</button>
    </div>

    <div class="hud">
      <div class="team-hud">
        <div class="team-label">{{ match.home.name }}</div>
        <div class="players-row">
          <div v-for="n in 11" :key="n" class="hud-player">{{ n }}</div>
        </div>
      </div>

      <div class="team-hud right">
        <div class="team-label">{{ match.away.name }}</div>
        <div class="players-row">
          <div v-for="n in 11" :key="n" class="hud-player">{{ n }}</div>
        </div>
      </div>
    </div>
    <div class="bottom-bar">
      <div class="player-status">
        <div v-for="p in players.slice(0,8)" :key="p.id" class="player-chip">{{ p.number }} {{ p.name.split(' ').slice(-1) }}</div>
      </div>
      <div class="save-indicator">
        <span v-if="saving">Guardando resultado...</span>
        <span v-else-if="saveError" class="save-error">{{ saveError }}</span>
        <span v-else>Resultado no guardado</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { apiService } from '../services/api.js'

const props = defineProps({
  match: {
    type: Object,
    required: true,
    default: () => ({ home: { name: 'Home' }, away: { name: 'Away' } })
  }
})

const playing = ref(false)
const time = ref(0) // seconds
const duration = 90 * 60 // 90 minutes in seconds for simulation (scaled)
const score = ref({ home: 0, away: 0 })
const intervalId = ref(null)
const pitch = ref(null)

const players = ref([])
const ball = ref({ x: 50, y: 50 })

function initPlayers() {
  players.value = []
  // si el match trae jugadores, mapearlos; si no, generar jugadores ficticios
  if (props.match && props.match.home && Array.isArray(props.match.home.jugadores) && props.match.home.jugadores.length > 0) {
    props.match.home.jugadores.slice(0,11).forEach((j, idx) => {
      players.value.push({ id: `H${j.id||idx}`, name: j.nombre || j.name || `H${idx+1}`, number: j.numero || idx+1, team: 'home', x: 18 + (idx%3)*6 + Math.random()*4, y: 12 + (idx%11)*7 % 80 + Math.random()*6 })
    })
  } else {
    for (let i = 1; i <= 11; i++) {
      players.value.push({ id: 'H' + i, name: `H${i}`, number: i, team: 'home', x: 20 + Math.random() * 30, y: 20 + Math.random() * 60 })
    }
  }

  if (props.match && props.match.away && Array.isArray(props.match.away.jugadores) && props.match.away.jugadores.length > 0) {
    props.match.away.jugadores.slice(0,11).forEach((j, idx) => {
      players.value.push({ id: `A${j.id||idx}`, name: j.nombre || j.name || `A${idx+1}`, number: j.numero || idx+1, team: 'away', x: 70 - (idx%3)*6 + Math.random()*4, y: 12 + (idx%11)*7 % 80 + Math.random()*6 })
    })
  } else {
    for (let i = 1; i <= 11; i++) {
      players.value.push({ id: 'A' + i, name: `A${i}`, number: i, team: 'away', x: 50 + Math.random() * 30, y: 20 + Math.random() * 60 })
    }
  }
}

function togglePlay() {
  playing.value = !playing.value
  if (playing.value) start()
  else stop()
}

function start() {
  if (intervalId.value) return
  intervalId.value = setInterval(step, 400)
}

function stop() {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
}

function resetMatch() {
  stop()
  time.value = 0
  score.value = { home: 0, away: 0 }
  ball.value = { x: 50, y: 50 }
  initPlayers()
  playing.value = false
}

function step() {
  // advance simulated time faster than real time
  time.value += 15 // 15 seconds per tick

  // randomly move ball towards a random player
  const target = players.value[Math.floor(Math.random() * players.value.length)]
  if (target) {
    ball.value.x += (target.x - ball.value.x) * 0.25 + (Math.random() - 0.5) * 3
    ball.value.y += (target.y - ball.value.y) * 0.25 + (Math.random() - 0.5) * 3
  }

  // small chance of a goal when ball near opposing goal area
  if (Math.random() < 0.02) {
    if (ball.value.x < 30) score.value.home += 1
    else if (ball.value.x > 70) score.value.away += 1
  }

  if (time.value >= duration) {
    stop()
    playing.value = false
    // al finalizar, guardar resultado en el backend
    saveMatchResult()
  }
}

onMounted(() => {
  initPlayers()
})

onBeforeUnmount(() => {
  stop()
})

const saving = ref(false)
const saveError = ref(null)

async function saveMatchResult() {
  // Evitar guardados múltiples
  if (saving.value) return
  saving.value = true
  saveError.value = null
  try {
    const payload = {
      grupo: 'SIM',
      equipoLocal: props.match.id || (props.match.home && props.match.home.id) || null,
      equipoVisitante: props.match.id || (props.match.away && props.match.away.id) || null,
      golLocal: score.value.home,
      golVisitante: score.value.away,
      estado: 'jugado'
    }

    // Si no hay IDs, crear partido sin IDs (backend valida)
    const resp = await apiService.createPartido(payload)
    if (!resp || !resp.success) {
      saveError.value = resp && resp.message ? resp.message : 'Error al guardar partido'
    }
  } catch (err) {
    console.error(err)
    saveError.value = 'Error al guardar partido'
  } finally {
    saving.value = false
  }
}

const formattedTime = computed(() => {
  const minutes = Math.floor(time.value / 60)
  const seconds = time.value % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

const ballStyle = computed(() => ({ left: ball.value.x + '%', top: ball.value.y + '%' }))

function playerStyle(p) {
  return { left: p.x + '%', top: p.y + '%' }
}
</script>

<style scoped>
.match-container { background: linear-gradient(180deg,#071224 0%, #04202b 100%); border-radius: .75rem; padding: 0.75rem; color: white }
.match-header { display:flex; justify-content:space-between; align-items:center; padding: .5rem; gap:1rem }
.header-left, .header-right { display:flex; align-items:center; gap:0.75rem }
.team-crest { width:44px; height:44px; border-radius:8px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.06); font-weight:800 }
.team-info { display:flex; flex-direction:column }
.team-info.right { text-align:right }
.team-name { font-weight:800 }
.team-code { font-size:0.8rem; opacity:0.8 }
.header-center { display:flex; flex-direction:column; align-items:center }
.scoreboard { display:flex; align-items:center; gap: .75rem; justify-content:center; background: rgba(0,0,0,0.25); padding: .25rem .9rem; border-radius: 999px; box-shadow: 0 6px 18px rgba(0,0,0,0.6) }
.score { font-size:2rem; font-weight:900; padding:0 .25rem }
.match-time { font-size:0.9rem; margin-top:4px; opacity:0.85 }
.pitch { margin: .5rem 0; background: linear-gradient(#1f8f4a,#15703a); height:360px; border-radius: .5rem; position:relative; overflow:hidden; cursor:pointer }
.ball { position:absolute; width:18px; height:18px; background: radial-gradient(circle at 30% 30%, #fff, #ddd); border-radius:50%; transform:translate(-50%,-50%); box-shadow:0 2px 6px rgba(0,0,0,0.6) }
.player { position:absolute; transform:translate(-50%,-50%); }
.dot { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-weight:700 }
.dot.home { background: #6b46c1 }
.dot.away { background: #b91c1c }
.match-controls { display:flex; gap:1rem; align-items:center; padding: .5rem }
.btn { background: rgba(255,255,255,0.06); border: none; padding: .5rem .75rem; border-radius: .5rem; color:white; cursor:pointer }
.hud { display:flex; justify-content:space-between; gap:1rem; margin-top:.5rem }
.team-hud { flex:1; background: rgba(255,255,255,0.03); padding:.5rem; border-radius:.5rem }
.team-hud.right { text-align:right }
.team-label { font-weight:700; margin-bottom:.5rem }
.players-row { display:flex; gap:.25rem; flex-wrap:wrap; justify-content:flex-start }
.team-hud.right .players-row { justify-content:flex-end }
.hud-player { width:26px; height:26px; border-radius:4px; background: rgba(255,255,255,0.06); display:flex; align-items:center; justify-content:center; font-size:.75rem }

.bottom-bar { margin-top:.75rem; display:flex; align-items:center; gap:8px; background: rgba(0,0,0,0.35); padding:8px; border-radius:8px }
.player-status { display:flex; gap:6px; align-items:center; overflow:auto }
.player-chip { min-width:44px; height:28px; background:rgba(255,255,255,0.04); color:#fff; display:flex; align-items:center; justify-content:center; border-radius:6px; font-size:0.8rem }
.save-indicator { margin-left:auto; font-size:0.85rem; opacity:0.9 }
.save-error { color:#ff8686; font-size:0.85rem }
</style>
