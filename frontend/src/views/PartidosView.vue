<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h1 class="text-4xl font-bold text-world-blue">📅 Partidos</h1>
      <div class="flex gap-2">
        <button
          v-for="filtro in filtros"
          :key="filtro"
          @click="estadoFiltro = filtro"
          :class="[
            'px-4 py-2 rounded-lg font-semibold transition-colors',
            estadoFiltro === filtro
              ? 'btn-primary'
              : 'btn-secondary'
          ]"
        >
          {{ filtro === 'todos' ? 'Todos' : (filtro === 'pendiente' ? 'Pendientes' : 'Jugados') }}
        </button>
      </div>
    </div>

    <LoadingSpinner v-if="cargando" message="Cargando partidos..." />

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div
        v-for="partido in partidosFiltrados"
        :key="partido.id"
        class="card"
      >
        <div class="flex justify-between items-center mb-4">
          <span class="text-sm font-semibold text-world-blue">Grupo {{ partido.grupo }}</span>
          <span
            :class="[
              'px-3 py-1 rounded-full text-sm font-semibold',
              partido.estado === 'jugado'
                ? 'bg-world-green text-white'
                : 'bg-yellow-100 text-yellow-800'
            ]"
          >
            {{ partido.estado === 'jugado' ? 'Jugado' : 'Pendiente' }}
          </span>
        </div>

        <div class="flex items-center justify-between gap-4">
          <div class="flex-1 text-right">
            <p class="font-bold text-lg">{{ partido.equipoLocal.nombre }}</p>
            <p class="text-sm text-gray-500">Local</p>
          </div>

          <div class="flex items-center justify-center px-4">
            <p v-if="partido.estado === 'jugado'" class="text-3xl font-bold text-world-blue">
              {{ partido.golLocal }} - {{ partido.golVisitante }}
            </p>
            <p v-else class="text-2xl font-bold text-gray-400">vs</p>
          </div>

          <div class="flex-1">
            <p class="font-bold text-lg">{{ partido.equipoVisitante.nombre }}</p>
            <p class="text-sm text-gray-500">Visitante</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!cargando && partidosFiltrados.length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg">No hay partidos con este filtro</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { apiService } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const partidos = ref([])
const estadoFiltro = ref('todos')
const filtros = ['todos', 'pendiente', 'jugado']
const cargando = ref(true)

const partidosFiltrados = computed(() => {
  if (estadoFiltro.value === 'todos') return partidos.value
  return partidos.value.filter(p => p.estado === estadoFiltro.value)
})

onMounted(async () => {
  try {
    const response = await apiService.getPartidos()
    partidos.value = response.data || []
  } catch (error) {
    console.error('Error al cargar partidos:', error)
  } finally {
    cargando.value = false
  }
})
</script>
