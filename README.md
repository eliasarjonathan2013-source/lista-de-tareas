# Lista de tareas

App web pequeña para gestionar tareas del día. Está hecha con React 18, TypeScript y Vite, sin backend: las tareas se guardan en el `localStorage` del navegador.

## Cómo correrla

```bash
npm install
npm run dev
```

Abre la dirección que muestra Vite (por defecto `http://localhost:3000`).

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Qué hace

- **Añadir tareas**: escribe el texto y pulsa "Añadir" o Enter.
- **Marcar y desmarcar**: la casilla tacha la tarea y actualiza el contador de pendientes.
- **Filtros**: "Todas", "Pendientes" y "Hechas" muestran solo las tareas de cada grupo.
- **Borrar**: la ✕ elimina una tarea; "Borrar completadas" quita todas las hechas.
- **Persistencia**: la lista se mantiene al recargar la página en el mismo navegador.

## Estructura

```
src/App.tsx       lógica y pantalla de la lista
src/styles.css    estilos
src/main.tsx      punto de entrada
vite.config.ts    configuración de Vite
```

## Nota

Los datos viven solo en el navegador. Si borras los datos del sitio, se pierde la lista.
