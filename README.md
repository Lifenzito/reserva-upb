# Sistema de Reservas Universitarias — reserva-upb

## Descripción
Este proyecto es una aplicación web desarrollada en Vue 3 con Vite y TailwindCSS, diseñada para gestionar las reservas de espacios dentro de una universidad (como aulas, laboratorios y salas de estudio).
Permite:
- Crear una nueva reserva indicando nombre, fecha, hora y tipo de espacio.
- Visualizar todas las reservas realizadas.
- Cancelar reservas existentes.
- Mostrar notificaciones visuales ("toasts") cuando se crea o cancela una reserva.

El objetivo principal fue aplicar los conceptos de desarrollo frontend moderno, manejo de estado local mediante localStorage y estilos dinámicos con TailwindCSS.

---

## Tecnologías utilizadas
| Tecnología | Descripción |
|-------------|-------------|
| Vue 3 | Framework progresivo de JavaScript para construir interfaces de usuario reactivas. |
| Vite | Herramienta de compilación rápida para proyectos Vue. |
| TailwindCSS | Framework de CSS utilitario para crear interfaces modernas y responsivas. |
| Vue3-Toastify | Librería ligera para mostrar notificaciones visuales. |
| Vitest | Framework de pruebas unitarias inspirado en Jest, optimizado para proyectos Vite/Vue. |

---

## Instalación y ejecución

### 1. Clonar el repositorio
git clone https://github.com/Lifenzito/reserva-upb.git
cd reserva-upb/reserva-upb

### 2. Instalar dependencias
npm install

### 3. Ejecutar la aplicación
npm run dev
Luego abre el navegador en: http://localhost:5173/

### 4. Ejecutar las pruebas unitarias
npm run test

---

## Pruebas automatizadas
Se usó Vitest para validar el comportamiento del composable useReservations.js.
Los tests verifican que:
- Una reserva pueda agregarse correctamente.
- Una reserva pueda eliminarse del listado.
- El estado se mantenga sincronizado con localStorage.

Archivo de prueba:
/tests/useReservations.test.js

---

## Estructura del proyecto
reserva-upb/
│
├── src/
│   ├── assets/
│   │   ├── tailwind.css
│   │   └── vue.svg
│   ├── components/
│   │   ├── ReservationForm.vue
│   │   ├── ReservationsList.vue
│   │   └── SpaceCard.vue
│   ├── composables/
│   │   └── useReservations.js
│   ├── data/
│   │   └── spaces.js
│   ├── App.vue
│   ├── main.js
│   └── style.css
│
├── tests/
│   └── useReservations.test.js
│
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js

---

## Autor
Lifeng Chen  
Estudiante de Ingeniería de Sistemas — Universidad Pontificia Bolivariana  
Medellín, Colombia  

---

## Licencia
Este proyecto fue desarrollado con fines académicos para la materia Ingeniería de Software.  
Puede utilizarse con propósitos educativos y de aprendizaje.
