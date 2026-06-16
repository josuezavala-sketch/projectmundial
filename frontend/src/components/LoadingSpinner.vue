<template>
  <div class="loading-spinner-wrapper">
    <div class="loading-bg"></div>

    <div class="loading-card">
      <div class="ball-frame">
        <svg class="ball-svg" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="50" fill="#f8fafc" stroke="#0f172a" stroke-width="8" />
          <path class="ball-line" d="M20,60 C30,20 90,20 100,60 C90,100 30,100 20,60" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" />
          <path class="ball-line" d="M60,20 C20,30 20,90 60,100 C100,90 100,30 60,20" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" />
          <circle cx="60" cy="60" r="16" fill="#0f172a" />
        </svg>
      </div>

      <div class="loading-copy">
        <p class="text-2xl font-bold text-world-blue">{{ message }}</p>
        <p class="text-sm text-slate-600">Actualizando datos del torneo...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  message: {
    type: String,
    default: 'Cargando...'
  }
})
</script>

<style scoped>
.loading-spinner-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 2rem;
  padding: 2rem;
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(16px);
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.18);
}

.loading-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.32), transparent 20%),
              radial-gradient(circle at 80% 30%, rgba(249, 115, 22, 0.28), transparent 18%),
              radial-gradient(circle at 50% 80%, rgba(16, 185, 129, 0.22), transparent 22%);
  animation: drift 12s linear infinite;
  opacity: 0.95;
}

.loading-card {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  gap: 1.5rem;
  width: 100%;
  max-width: 420px;
}

.ball-frame {
  width: 140px;
  height: 140px;
  display: grid;
  place-items: center;
  border-radius: 9999px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.16), rgba(255, 255, 255, 0.08));
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08), 0 20px 40px rgba(15, 23, 42, 0.12);
}

.ball-svg {
  width: 100%;
  height: 100%;
  animation: spin 2.4s linear infinite;
}

.ball-line {
  stroke-dasharray: 120 80;
  stroke-dashoffset: 0;
  animation: pulse 1.6s ease-in-out infinite;
}

.loading-copy {
  text-align: center;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% {
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dashoffset: 60;
  }
}

@keyframes drift {
  from { transform: translate(0, 0); }
  to { transform: translate(24px, -24px); }
}
</style>
