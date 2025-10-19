<template>
  <div>
    <h2 class="font-semibold text-lg mb-2">Reservas</h2>
    <p v-if="reservas.length === 0" class="text-sm text-gray-600">
      Aún no hay reservas.
    </p>

    <ul v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <li
        v-for="r in reservas"
        :key="r.id"
        class="border rounded-xl p-3 bg-white"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="font-semibold">{{ nombreEspacio(r.espacioId) }}</p>
            <p class="text-sm text-gray-600">{{ r.fecha }} • {{ r.hora }}</p>
            <p class="text-sm">
              <span class="text-gray-500">Reservado por:</span> {{ r.nombre }}
            </p>
          </div>
          <button
            @click="cancelar(r.id)"
            class="text-xs px-2 py-1 rounded-lg border hover:bg-red-50 text-red-700 border-red-200"
          >
            Cancelar
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useReservations } from '../composables/useReservations'
import { SPACES } from '../data/spaces'
import { toast } from 'vue3-toastify'

const { reservas, removeById } = useReservations()
const nombreEspacio = id => SPACES.find(s => s.id === id)?.nombre ?? id

function cancelar (id) {
  removeById(id)
  toast.info('Reserva cancelada')
}
</script>