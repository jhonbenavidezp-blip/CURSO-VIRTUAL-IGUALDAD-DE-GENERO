# Curso virtual: Igualdad de género

Versión final del sitio estático, preparada para publicarse en **GitHub Pages** y construida a partir de la versión final del diseño instruccional cargada el 29 de noviembre de 2026.

## Contenido
- `index.html`: portada, navegación, dos unidades, recursos, actividades, evaluación, calificaciones y licencia.
- `styles.css`: diseño responsive con paleta azul institucional, turquesa y acentos complementarios.
- `app.js`: navegación móvil, rúbricas desplegables, calculadora de nota, evaluación aleatoria y temporizador.
- `data.json`: 20 preguntas del banco, las cuatro rúbricas, las dos tablas de conversión sobre 16 puntos, la escala de evaluación de 10 preguntas y lecturas.
- `assets/`: emblema del curso, logo de Uniautónoma del Cauca y distintivo de licencia CC BY-NC-ND 4.0.
- `PROMPT_PARA_REUTILIZAR.txt`: prompt maestro para futuras actualizaciones.
- `LICENCIA.txt`: resumen y enlace a los términos legales.

## Publicar en GitHub Pages
1. Descomprime este archivo ZIP.
2. Entra al repositorio de GitHub.
3. Sube el contenido de esta carpeta a la raíz del repositorio (debe quedar `index.html` directamente en la raíz).
4. Ve a **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Selecciona la rama `main` y la carpeta `/ (root)`, luego guarda.
7. Espera la publicación y abre la URL que GitHub Pages muestra en esa sección.

## Funciones interactivas
- Navegación por secciones y menú adaptable a móviles.
- Juego Genially integrado en la Unidad 1 y enlace alternativo para abrirlo aparte.
- Cuatro rúbricas desplegables, con criterios y descriptores de la versión final del documento.
- Tablas de calificación de las rúbricas sobre 16 puntos, la tabla de conversión de 1.0 a 5.0 y escala del cuestionario de 10 preguntas.
- Calculadora de nota final: foros 20 %, actividades pedagógicas 45 % y evaluación 35 %.
- Evaluación de práctica: selecciona 10 preguntas aleatorias de un banco de 20, tiene 60 minutos y permite dos intentos en el navegador.

## Consideraciones técnicas
- El sitio no requiere base de datos ni backend.
- El cuestionario es una simulación front-end: guarda los intentos en el almacenamiento local del navegador, pero no envía notas al docente ni sincroniza resultados entre dispositivos. No sustituye la configuración segura del cuestionario en Moodle.
- Genially, Padlet, YouTube, Canva y las lecturas externas requieren conexión a internet.
- El iframe de Genially puede depender de las políticas de inserción del proveedor o de la red; se conserva el botón de apertura externa como alternativa.
\n\n## Ajustes de la última versión del diseño instruccional\n- Unidad 1: se añadió la actividad «¿Igualdad o desigualdad?» con cinco situaciones, publicación en Padlet, coevaluación y su rúbrica específica.\n- Unidad 2: se organizó la construcción del acuerdo como Actividad 1 y la campaña digital como Actividad 2.\n- Se actualizó la indicación de que el docente evalúa todas las campañas y cada grupo evalúa la campaña de otro equipo.\n- Se mantuvieron el diseño visual, los logotipos, Genially, los recursos, el cuestionario, las ponderaciones, la calculadora, la navegación y la licencia del paquete anterior.\n

## Corrección técnica de funcionamiento
Se corrigió `app.js`, que tenía secuencias de salto de línea literales y una cadena JavaScript partida, lo que impedía analizar y ejecutar el archivo completo. Ahora:
- Las lecturas de ambas unidades se cargan desde `data.json`.
- Se muestran las cinco rúbricas (foros 1 y 2, actividad de Unidad 1, acuerdo y campaña).
- Se muestran las tablas de conversión de puntajes y la escala del cuestionario.
- Los botones de consulta y ocultamiento de rúbricas responden correctamente.
- La calculadora actualiza la nota ponderada al modificar cualquiera de los cinco campos.
- El cuestionario se habilita después de cargar el banco de preguntas.
- Si `data.json` no carga, la página muestra un aviso en lugar de dejar los apartados vacíos.
