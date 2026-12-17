- Aplica etiquetas de diseño al proyecto de esta carpeta mediante la última versión de TailWindCSS.

Aplica las siguientes reglas de usabilidad y pautas de diseño:
- Instala Tailwind v4 con el plugin @tailwindcss/vite, crea src/index.css con @import "tailwindcss" e impórtalo en main.tsx.
- Conserva la lógica, los tipos y las llamadas a la API; cambia solo marcado y clases.
- Consistencia: usa fondo slate-100, tarjetas blancas, botón principal blue-600, borrado red-600 y el mismo redondeado (rounded-lg).
- Jerarquía: muestra el título grande en una cabecera y ordena buscador, formulario y tabla en secciones separadas, con ancho máximo max-w-5xl.
- Formulario: asocia una etiqueta visible a cada campo; usa 1 columna en móvil y 2 en pantallas grandes.
- Tabla: cabecera slate-200, filas alternas en azul claro y precio y stock alineados a la derecha.
- Tipo: muéstralo como etiqueta redondeada, con un color por tipo y su texto siempre visible.
- Stock: si quedan 3 o menos, añade el texto "Últimas unidades" en ámbar.
- Feedback: aplica hover y transición a los botones; mientras se guarda, deshabilita el botón, marca aria-busy y muestra "Guardando…".
- Errores: muéstralos en una caja roja con role="alert".
- Accesibilidad: contraste mínimo 4.5:1 y contorno visible con focus-visible.
- Simplicidad: deja una sola acción principal destacada por zona.
- Responsive: permite que las acciones salten de línea y que la tabla tenga scroll horizontal.