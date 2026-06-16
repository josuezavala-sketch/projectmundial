<template>
  <nav class="bg-world-blue text-white shadow-lg">
    <div class="container mx-auto px-4 py-4">
      <div class="flex justify-between items-center">
        <div class="text-2xl font-bold">
          ⚽ Mundial 2026 Simulator
        </div>
        <div class="flex gap-4">
          <button
            v-for="tab in tabs"
            :key="tab.id"
             @click="activeTab = tab.id"
            :class="[
              'px-4 py-2 rounded-lg font-semibold transition-colors',
              activeTab === tab.id
                ? 'bg-world-gold text-black'
                : 'bg-blue-700 hover:bg-blue-600'
            ]"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </div>
  </nav>

  <section class="hero-banner mb-8 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 text-white shadow-2xl">
    <div class="hero-background"></div>
    <div class="container mx-auto px-4 py-12 relative">
      <div class="grid gap-10 lg:grid-cols-[1.5fr_1fr] items-center">
        <div class="space-y-6">
          <div class="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.25em] text-world-gold ring-1 ring-white/20">
            Mundial 2026
          </div>
          <h1 class="text-5xl font-black leading-tight md:text-6xl">La copa está en tu interfaz</h1>
          <p class="max-w-2xl text-lg text-slate-300">Explora equipos, grupos, partidos y clasificaciones con un fondo dinámico, animaciones y carga visual que acompaña cada actualización.</p>
          <div class="inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20">
            <span class="text-world-gold">🏆</span>
            Interfaz con energía mundialista
          </div>
        </div>

        <div class="hero-image flex justify-center">
          <div class="trophy-card">
            <svg viewBox="0 0 280 320" class="trophy-svg" aria-hidden="true">
              <defs>
                <linearGradient id="cupGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#facc15" />
                  <stop offset="100%" stop-color="#fb923c" />
                </linearGradient>
              </defs>
              <path d="M80 80 C80 20 200 20 200 80 C200 140 160 180 160 220 L120 220 C120 180 80 140 80 80 Z" fill="url(#cupGradient)" stroke="#92400e" stroke-width="6" />
              <path d="M90 70 C70 80 60 110 70 140 C80 170 120 190 120 190" fill="none" stroke="#92400e" stroke-width="8" />
              <path d="M190 70 C210 80 220 110 210 140 C200 170 160 190 160 190" fill="none" stroke="#92400e" stroke-width="8" />
              <path d="M120 220 L160 220 L154 280 L126 280 Z" fill="#f59e0b" stroke="#92400e" stroke-width="6" />
              <path d="M116 280 L164 280" stroke="#92400e" stroke-width="6" />
              <circle cx="140" cy="50" r="10" fill="#f59e0b" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="container mx-auto px-4 py-8">
    <EquiposView v-if="activeTab === 'equipos'" />
    <AlineacionView v-if="activeTab === 'alineacion'" />
    <GruposView v-if="activeTab === 'grupos'" />
    <PartidosView v-if="activeTab === 'partidos'" />
    <SimulacionView v-if="activeTab === 'simulacion'" />
    <TablasView v-if="activeTab === 'tablas'" />
    <ClasificadosView v-if="activeTab === 'clasificados'" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import EquiposView from './views/EquiposView.vue'
import GruposView from './views/GruposView.vue'
import PartidosView from './views/PartidosView.vue'
import SimulacionView from './views/SimulacionView.vue'
import TablasView from './views/TablasView.vue'
import ClasificadosView from './views/ClasificadosView.vue'
import AlineacionView from './views/AlineacionView.vue'

const activeTab = ref('equipos')

const tabs = [
  { id: 'equipos', label: '👥 Equipos' },
  { id: 'alineacion', label: '⚽ Alineación' },
  { id: 'grupos', label: '🏆 Grupos' },
  { id: 'partidos', label: '📅 Partidos' },
  { id: 'simulacion', label: '⚡ Simular' },
  { id: 'tablas', label: '📊 Tablas' },
  { id: 'clasificados', label: '✅ Clasificados' }
]
</script>

<style scoped>
.hero-banner {
  position: relative;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 15% 20%, rgba(248, 198, 26, 0.25), transparent 22%),
              radial-gradient(circle at 85% 15%, rgba(14, 165, 233, 0.22), transparent 18%),
              radial-gradient(circle at 50% 80%, rgba(52, 211, 153, 0.18), transparent 24%);
  opacity: 0.95;
  animation: heroDrift 18s linear infinite;
}

.hero-background::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.04), transparent 42%, rgba(255,255,255,0.08) 100%);
}

.hero-banner .container {
  position: relative;
  z-index: 1;
}

.hero-image {
  display: flex;
  justify-content: center;
}

.trophy-card {
  width: min(100%, 320px);
  padding: 1.5rem;
  border-radius: 2rem;
  background: rgba(255,255,255,0.08);
  box-shadow: inset 0 2px 20px rgba(255,255,255,0.08), 0 30px 80px rgba(15,23,42,0.3);
}

.trophy-svg {
  width: 100%;
  height: auto;
  display: block;
}

@keyframes heroDrift {
  from { transform: translate(0,0); }
  to { transform: translate(-30px, 30px); }
}
</style>
