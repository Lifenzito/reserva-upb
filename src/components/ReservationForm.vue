<template>
  <form @submit.prevent="crear" class="space-y-3">
    <div>
      <label class="block text-sm font-medium">Nombre</label>
      <input
        v-model="nombre"
        class="w-full border rounded-xl p-2"
        placeholder="Tu nombre"
        required
      />
    </div>

    <div>
      <label class="block text-sm font-medium">Espacio</label>
      <select v-model="espacioId" class="w-full border rounded-xl p-2">
        <option v-for="s in spaces" :key="s.id" :value="s.id">{{ s.nombre }}</option>
      </select>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <div>
        <label class="block text-sm font-medium">Fecha</label>
        <input
          v-model="fecha"
          type="date"
          class="w-full border rounded-xl p-2"
          :min="hoy"
          required
        />
      </div>
      <div>
        <label class="block text-sm font-medium">Hora (bloques de 1 h)</label>
        <!-- step=3600 limita el selector a saltos de 1 hora -->
        <input
          v-model="hora"
          type="time"
          step="3600"
          class="w-full border rounded-xl p-2"
          required
        />
      </div>
    </div>

    <button class="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700">
      Reservar
    </button>
  </form>
</template>

<script setup>
import { ref, computed } from 'vue'
import { SPACES as spaces } from '../data/spaces'
import { useReservations } from '../composables/useReservations'
import { toast } from 'vue3-toastify'

const props = defineProps({
  preselectedId: { type: String, default: spaces[0]?.id }
})

const { add, reservas } = useReservations()

const nombre = ref('')
const espacioId = ref(props.preselectedId)
const fecha = ref('')
const hora = ref('') // formato HH:mm

const hoy = computed(() => new Date().toISOString().slice(0, 10))

// ───────────────────────── helpers ─────────────────────────
function esPasado (fechaISO, hhmm) {
  if (!fechaISO || !hhmm) return false
  const d = new Date(`${fechaISO}T${hhmm}:00`)
  return d.getTime() < Date.now() - 60_000
}

// Normaliza a HH:00 (si el usuario intenta poner 15:23, lo convertimos a 15:00)
function normalizarHora (hhmm) {
  if (!hhmm) return hhmm
  const hh = hhmm.slice(0, 2)
  return `${hh}:00`
}

// ¿Ambas horas caen en la MISMA hora?
function mismaHora (h1, h2) {
  if (!h1 || !h2) return false
  return h1.slice(0, 2) === h2.slice(0, 2)
}

// Conflicto: mismo espacio + misma fecha + misma HORA (bloque de 1h)
function existeConflicto (espacioId, fecha, hora) {
  return reservas.value.some(r =>
    r.espacioId === espacioId &&
    r.fecha === fecha &&
    mismaHora(r.hora, hora)
  )
}

// ───────────────────────── crear ─────────────────────────
function crear () {
  if (!nombre.value.trim()) {
    toast.error('Debes ingresar tu nombre')
    return
  }

  // Normalizamos la hora a HH:00 y también el v-model
  const horaBloque = normalizarHora(hora.value)
  hora.value = horaBloque

  if (esPasado(fecha.value, horaBloque)) {
    toast.error('No puedes reservar en una fecha/hora pasada')
    return
  }

  if (existeConflicto(espacioId.value, fecha.value, horaBloque)) {
    toast.error('Ese espacio ya está reservado en ese bloque de 1 hora')
    return
  }

  add({
    id: `${espacioId.value}-${fecha.value}-${horaBloque}`,
    nombre: nombre.value.trim(),
    espacioId: espacioId.value,
    fecha: fecha.value,
    hora: horaBloque // guardamos la hora normalizada HH:00
  })

  toast.success('Reserva creada correctamente (bloque de 1 hora)')
  nombre.value = ''
}
</script>