import { ref } from 'vue';
const KEY = 'reservas-upb';
export function useReservations() {
  const reservas = ref(JSON.parse(localStorage.getItem(KEY) || '[]'));
  const add = (reserva) => {
    reservas.value = [reserva, ...reservas.value];
    localStorage.setItem(KEY, JSON.stringify(reservas.value));
  };
  const removeById = (id) => {
    reservas.value = reservas.value.filter(r => r.id !== id);
    localStorage.setItem(KEY, JSON.stringify(reservas.value));
  };
  return { reservas, add, removeById };
}
