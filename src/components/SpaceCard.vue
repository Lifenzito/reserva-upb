<template>
  <button
    @click="$emit('select', space)"
    class="w-full text-left bg-white border rounded-xl p-3 hover:shadow transition"
  >
    <div class="flex items-center justify-between">
      <h3 class="font-semibold">{{ space.nombre }}</h3>
      <span class="text-xs px-2 py-1 rounded-full border text-gray-600">
        {{ space.tipo }}
      </span>
    </div>
    <p class="text-xs text-gray-600 mt-1">Capacidad: {{ space.capacidad }} personas</p>
  </button>
</template>

<script setup>
defineProps({ space: Object })
defineEmits(['select'])
</script>