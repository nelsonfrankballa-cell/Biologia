# Atlas celular y reproductivo · Medicina

Web estática para exposición y estudio, con HTML, CSS y JavaScript editables. Conserva los temas anteriores y amplía el recorrido reproductivo. Incluye 32 temas, 156 etapas, 32 exploradores de organización interna y 165 componentes explicados. Los recuentos corresponden a esta entrega, no a un inventario exhaustivo de todas las proteínas celulares.

## Cómo usar

1. Descomprime el paquete completo y abre `index.html` en un navegador con WebGL. No abras el HTML dentro del ZIP.
2. Elige un tema en el menú. Alterna **Exponer** y **Para estudiar**. Los textos largos tienen desplazamiento propio.
3. **Anterior**, **Siguiente**, **Reproducir**, pausa, reinicio y la línea temporal controlan el recorrido. En la lectura de estudio puedes mantener los pasos anteriores.
4. Haz clic en una estructura o en **Organización interna 3D** para abrir su acercamiento. **Atlas por dentro** reúne todos los exploradores, incluidas las células germinales y la anatomía reproductiva.
5. Dentro del acercamiento, elige cada componente y lee organización, función y profundización. **Abrir esta pieza en 3D** muestra su vista individual; puedes regresar al conjunto. El botón ⟳ activa o detiene el giro automático de la vista, que no representa una rotación biológica obligatoria. Los componentes se revelan al avanzar; retroceder retira los posteriores. **Ver modelo completo** permite conservar todo el contexto. Los componentes anteriores también se pueden releer.
6. Arrastra con ratón o un dedo para girar. Usa la rueda o los botones +/− para acercar. ↺ restaura la vista. El modelo, controles y lectura se adaptan a móvil, tableta y computador.
7. **Libro y referencia** abre las páginas locales disponibles y enlaces a las figuras universitarias consultadas.

## Recorrido reproductivo

- Células germinales primordiales y mitosis de precursores.
- Espermatogonias, espermatocitos primarios y secundarios, espermátidas, espermiogénesis y espermatozoide.
- Ovogonias, ovocito primario, secundario y productos de las divisiones.
- Ovario: cubierta, corteza, médula, folículos y cuerpo lúteo.
- Folículo: ovocito, zona pelúcida, corona/cúmulo, granulosa, antro y tecas. Se distinguen etapa folicular y etapa del ovocito.
- Ovulación: reanudación de meiosis I, estigma, apertura superficial y liberación del complejo.
- Fimbrias, ostio abdominal, infundíbulo, ampolla, istmo, porción uterina y transporte.
- Comparación entre ovocito secundario y primer cuerpo polar, con dotación cromosómica y cantidad de ADN.
- Formación del segundo cuerpo polar: pausa en metafase II, activación, anafase, división desigual, separación y pronúcleo femenino.
- Meiosis I y II, subfases de profase I, recombinación, segregación y fecundación.

## Descargar documentos

**Guion PDF** reúne el trabajo y el atlas interno, con referencias. **PDF del tema** descarga el tema activo. Dentro de cada explorador hay otro botón **PDF** para sus componentes.

La carpeta `documentos` contiene el guion, los temas, el atlas interno reunido y un ZIP con los PDF individuales de organización interna. Los mismos documentos descargables están incorporados en `recursos.js` y **todos** los fragmentos `recursos-XX.js`: esto permite la descarga mediante Blob tanto en local como en GitHub Pages. Conserva todos los fragmentos. Los datos del PDF se cargan al pedir una descarga para que el laboratorio pueda abrirse sin esperar a todos los documentos. No requiere conexión para los modelos, textos y PDF; los enlaces a libros externos sí requieren internet.

## Subir o reemplazar en GitHub Pages

1. Sube el **contenido** de la carpeta, no el ZIP como un solo archivo. `index.html` debe quedar en la raíz del repositorio.
2. Conserva las carpetas `vendor`, `fuentes` y `documentos`, junto a los JS y CSS. No cambies mayúsculas ni nombres.
3. Puedes hacer cargas separadas: primero archivos de la raíz, después `vendor`, después `fuentes`, después `documentos`. Para una carpeta, arrástrala completa desde el administrador de archivos a la raíz del repositorio. Confirma cada lote con **Commit changes**.
4. Los PDF incorporados se distribuyen en fragmentos para que ningún archivo del sitio supere 25 MiB. El ZIP completo es una entrega: no es el archivo que debes cargar directamente al repositorio.
5. Si reemplazas la versión anterior, sobrescribe los nombres coincidentes y añade los nuevos, incluidos `detalle-*`, `reproduccion.js` y todos los `recursos-XX.js`.
6. En **Settings → Pages**, usa `main` y `/(root)` si publicas desde rama. Espera al despliegue y recarga con Ctrl+F5.

## Fuentes y alcance

El temario sigue el Word aportado. Las bases son Thompson & Thompson, *Genética en medicina*, 7.ª edición, y Joanne Evans, *Lo esencial en Célula y genética*, Cursos Crash, 3.ª edición. Se indican páginas impresas y del PDF cuando están disponibles.

Con autorización del usuario, se complementa con Betts et al., *Anatomy and Physiology 2e* (OpenStax, 2022); Alberts et al., *Molecular Biology of the Cell*, 4.ª edición (Garland Science, 2002); y Cooper, *The Cell: A Molecular Approach*, 2.ª edición (Sinauer, 2000). Las referencias y enlaces se identifican en cada explorador y en el PDF. Las figuras de internet sirven para contrastar componentes; los modelos son geometría original, no conversiones automáticas ni copias de fotografías. Se conserva la referencia de membrana aportada por el usuario.

OpenStax se atribuye en los apartados correspondientes; la edición web consultada indica CC BY-NC-SA 4.0. El uso previsto de este material es educativo y no comercial. Las páginas de los libros aportados conservan sus referencias; no se redistribuyen los libros completos. Three.js r160 se incluye localmente bajo MIT (ver `vendor`).

## Interpretar los modelos

Son reconstrucciones didácticas en corte, sin escala histológica o molecular exacta. Las proteínas representan organización funcional, no estructuras atómicas resueltas. Colores convencionales; algunas piezas se separan o amplían para identificarlas. Los procesos cromosómicos utilizan un modelo reducido 2n = 4 o n = 2; el texto explica las cifras humanas. El orden de aparición de componentes anatómicos no representa su orden de formación.

La ovulación normalmente libera un **ovocito secundario detenido en metafase II**, con n y 2C. Completar meiosis II requiere activación asociada a fecundación; no es consecuencia de entrar en la trompa. Primer y segundo cuerpo polar se explican por separado. El transporte tubárico no presupone una unión cerrada entre ovario y trompa.

La rotación 3D necesita WebGL. En un navegador que no lo habilite, el explorador muestra una captura general de respaldo con toda la teoría disponible; esa captura no sustituye la manipulación 3D. No es herramienta diagnóstica ni simulación física.

## Identidad visual de la web

La cabecera utiliza el nombre Universidad Católica de Santiago de Guayaquil y el logotipo publicado por la UCSG en https://www.ucsg.edu.ec/wp-content/uploads/2024/03/logo-ucsg-bla.png . Se conserva el gráfico y su proporción, sobre fondo de contraste. La imagen está incorporada en el HTML para que no dependa de enlaces externos.

## Colores de la página

El menú incluye 16 temas: Océano, Violeta, Ámbar, Noche, UCSG, Zafiro, Esmeralda, Coral, Rosa, Turquesa, Índigo, Cobre, Lima, Aurora, Medianoche y Carbón. Elige el nombre en Apariencia o pulsa una muestra de color. La preferencia se conserva en el navegador cuando el almacenamiento local está disponible. El logo mantiene sus colores y proporciones.
