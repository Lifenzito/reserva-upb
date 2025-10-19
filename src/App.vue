<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 p-6">
    <h1 class="text-2xl font-bold mb-4 text-center">
      Sistema de Reservas Universitarias
    </h1>

    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Columna izquierda: espacios + filtro -->
      <section class="lg:col-span-2">
        <div class="flex items-end justify-between gap-3 mb-3">
          <div>
            <h2 class="text-lg font-semibold">Espacios disponibles</h2>
            <p class="text-sm text-gray-600">Clic para preseleccionar en el formulario</p>
          </div>
          <div class="flex items-center gap-2">
            <label class="text-sm text-gray-600">Filtrar por tipo:</label>
            <select v-model="filtroTipo" class="border rounded-lg p-1 text-sm">
              <option value="">Todos</option>
              <option v-for="t in tipos" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          <SpaceCard
            v-for="s in filteredSpaces"
            :key="s.id"
            :space="s"
            @select="(sp) => (selectedId = sp.id)"
          />
        </div>
      </section>

      <!-- Columna derecha: formulario -->
      <aside class="lg:col-span-1">
        <div class="bg-white rounded-2xl border p-4 sticky top-6">
          <h2 class="text-lg font-semibold mb-3">Crear reserva</h2>
          <ReservationForm :preselected-id="selectedId" />
        </div>
      </aside>

      <!-- Abajo: reservas -->
      <section class="lg:col-span-3">
        <ReservationsList />
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { SPACES as spaces } from './data/spaces'
import SpaceCard from './components/SpaceCard.vue'
import ReservationForm from './components/ReservationForm.vue'
import ReservationsList from './components/ReservationsList.vue'

const selectedId = ref(spaces[0]?.id)

// Filtro por tipo
const filtroTipo = ref('')
const tipos = [...new Set(spaces.map(s => s.tipo))]

const filteredSpaces = computed(() =>
  filtroTipo.value ? spaces.filter(s => s.tipo === filtroTipo.value) : spaces
)
</script>