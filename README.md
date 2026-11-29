# Curso virtual: Igualdad de género

Sitio estático listo para publicar en **GitHub Pages**.

## Contenido
- `index.html`: interfaz del curso y navegación.
- `styles.css`: diseño responsive.
- `app.js`: rúbricas, tablas, calculadora y evaluación interactiva.
- `data.json`: banco de 20 preguntas, lecturas y tablas.
- `assets/`: logos del curso y de Uniautónoma del Cauca.
- `PROMPT_PARA_REUTILIZAR.txt`: prompt maestro para futuras iteraciones.

## Publicar en GitHub Pages
1. Descomprime el ZIP.
2. Entra al repositorio de GitHub donde publicarás el curso.
3. Sube **el contenido de esta carpeta** a la raíz del repositorio (debe quedar `index.html` en la raíz).
4. Ve a **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Selecciona la rama `main` y la carpeta `/ (root)`, luego guarda.
7. Espera la publicación y abre la URL que GitHub Pages muestra en esa sección.

## Prueba local
Abre `index.html` con un navegador. Para una prueba local más fiel a GitHub Pages, sirve la carpeta con un servidor estático (por ejemplo, la extensión Live Server de VS Code), ya que el sitio carga `data.json` mediante `fetch`.

## Notas importantes
- El sitio no requiere base de datos ni backend.
- La evaluación interactiva selecciona 10 preguntas aleatorias del banco de 20 y guarda el número de intentos en el almacenamiento local del navegador. Es una herramienta de práctica front-end; no envía calificaciones al docente ni sincroniza intentos entre dispositivos.
- La nota final calculada es orientativa y utiliza exactamente las ponderaciones del diseño instruccional: foros 20%, actividades pedagógicas 45% y evaluación del módulo 35%.
- Los enlaces a Genially, Padlet, YouTube, Canva y lecturas abren servicios externos; requieren conexión a internet.
- El documento de diseño instruccional establece dos intentos para la evaluación de Moodle. La simulación web limita a dos intentos por navegador/dispositivo mediante almacenamiento local, pero no equivale a un control institucional seguro.
