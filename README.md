# Mis Aventuras

PWA en español para acompañar las vacaciones de un niño de nueve años. Usa HTML, CSS y módulos JavaScript, sin instalación de paquetes ni compilación.

## Uso

- En **Mi día**, toca el círculo para marcar o desmarcar una actividad. Toca su nombre para abrir tres ideas. **Aprender más** abre una ficha para adultos con la fuente y el autor.
- **Misiones** agrupa cinco hábitos independientes. En pantallas amplias aparecen al lado del horario. **Ideas** ofrece una propuesta para cada día de la semana.
- El contador incluye 18 actividades entre semana y 16 en fin de semana. El proyecto personal siempre es opcional. Khan Academy y Duolingo también son opcionales los sábados y domingos. Cada actividad opcional marcada aparece como extra.
- **Reiniciar día** pide confirmación. En el teléfono es el botón de flecha circular de la cabecera.

## Ejecutar en local

Desde esta carpeta, ejecuta `python3 -m http.server 4173 --bind 127.0.0.1` y abre [la app](http://127.0.0.1:4173/). Los módulos y la caché requieren servir la página por HTTP local o HTTPS. Para ejecutar las pruebas del horario, el estado y los iconos, usa `node --test` con Node.js 22.7 o posterior.

## Publicar e instalar

El [flujo incluido](.github/workflows/pages.yml) sigue la [guía de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). En el repositorio de destino, selecciona **Settings → Pages → Build and deployment → Source → GitHub Actions**. El flujo publica al actualizar la rama `main` o al ejecutarlo desde **Actions**. Solo incluye la app y sus licencias. La versión de caché cambia con cada commit.

Abre la URL HTTPS en el teléfono con conexión. En iPhone, usa Compartir en Safari y elige **Añadir a pantalla de inicio**. En Android, abre el menú de Chrome y elige **Instalar aplicación** o **Añadir a pantalla de inicio**. Tras la primera carga completa, el horario, las ideas y las fichas funcionan sin conexión. Los enlaces a publicaciones externas requieren internet.

## Datos y mantenimiento

El horario publicado será legible por quienes accedan al sitio. El código no contiene el nombre del niño. Las marcas se guardan en una sola entrada de `localStorage` llamada `horario:mis-aventuras:hoy`, con la fecha local y los identificadores marcados. Se descartan al llegar la medianoche o al volver a abrir la app. No hay registro histórico, servidor de datos ni sincronización entre dispositivos. Si el navegador bloquea el almacenamiento, se avisa y se usa la memoria de la sesión.

El contenido fijo está en [schedule.js](schedule.js) y [resources.js](resources.js). Los dibujos de [illustrations.js](illustrations.js) siguen el orden de las actividades. Al añadir archivos a la app, inclúyelos también en [sw.js](sw.js) y en el flujo de publicación. Para probar cambios locales con un navegador que ya tiene el sitio almacenado, desactiva el service worker en las herramientas de desarrollo o actualiza la versión de caché en `sw.js`.

Tipografías Nunito y Baloo 2 e iconos Lucide bajo sus [licencias](licenses/). La [ilustración del explorador](assets/explorador.webp) se creó con la herramienta integrada ImageGen y se optimizó a WebP.

<details>
<summary>Prompt de la ilustración</summary>

Use case: illustration-story. Asset type: panorama art for a children's daily adventure planner. Very wide horizontal 3:1 aspect ratio. No text at all. Edge-to-edge landscape. Beautiful professional polished vector storybook artwork, clean softly curved shapes, graphic, luminous, lushly layered, subtle printed grain and soft cel shading, modern and playful. A sunny alpine adventure scene. At x=77% of the canvas, a cute charming young orange red fox scout mascot with a round head, pointy ears with dark tips, cream cheeks, happy open smiling mouth, black bright little oval eyes, wearing a mustard yellow hiking backpack and a teal neckerchief, looking toward viewer and raising one paw waving hello. His big orange fluffy tail with white tip curls up behind on the right. Close-up waist-up view. The fox is the MAIN focal subject, ears at y=20% and eyes at y=45%, lower body cut off by bottom edge. Behind the fox in the center-right, a winding warm sandy path through vibrant rolling apple green hills that leads to blue teal mountains with snow tips, puffy white clouds, a few flying bird silhouettes, dark teal evergreen pine trees frame the far RIGHT edge, tiny white and yellow wildflowers. Clear pale sky blue background, bright daylight. Layout constraint: the LEFT 45% is almost entirely plain very light powder blue sky, empty negative space, with only a low strip of grassy hill at the bottom, the scenery gradually rises up to the right. Keep all important art including the fox's face in the central horizontal band between y=20 and 80%. Horizontal full bleed art, no lettering, no border, no interface, no logos or watermarks, no heavy outlines, no 3d.

</details>
