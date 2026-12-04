---
layout: default
title: Diseño CAD y ensamble
parent: D.U.M-E
nav_order: 5
permalink: /dum-e-diseno-ensamble/index.html
---

# Diseño CAD y ensamble mecánico

<div class="site-page-intro">
	<p class="site-eyebrow">AUTODESK INVENTOR · DISEÑO PARAMÉTRICO TOP-DOWN</p>
	<p class="site-page-lead">Metodología de modelado, integración de poleas y secuencia de ensamble del diseño mecánico.</p>
</div>

## Metodología CAD

1. **Esqueleto cinemático maestro:** crear `Esqueleto_Cinematico.ipt` con un boceto 2D maestro en el plano XY, tomando el eje del hombro como origen `(0,0)`. Definir las distancias entre centros de 264,08 mm y 242,60 mm y los diámetros primitivos para trazar bandas tangentes sin interferencia.
2. **Bibliotecas normalizadas:** añadir el perfil métrico GT2, paso de 2,0 mm y ancho de 6,0 mm, a las tablas XML del Design Accelerator (`Belts\GT2_6.xml`, `Pulleys\GT2_6.xml`, `SBelts.xml` y `SBeltsMap.xml`) para generar las geometrías de bandas y poleas.
3. **Integración para impresión:** fusionar mediante `Combine` las poleas conducidas con los componentes correspondientes: polea 54T integrada al eslabón 2 y polea 50T al bloque Pitch. Este método reduce uniones intermedias y juego mecánico (`backlash`).

La longitud exacta de cada banda depende de la geometría CAD y sus diámetros primitivos. Faltan las cotas completas de todas las poleas, tolerancias de perfil y longitudes finales de bandas.

## Secuencia de ensamble reportada

### 1. Base giratoria — Joint 1

Fijar el NEMA 17 con reductor 10:1 a la placa inferior de acrílico; acoplar la base giratoria o rodamiento de mesa y la placa superior móvil, donde se montan las torres de soporte impresas en PLA.

### 2. Hombro y puente concéntrico — Joint 2

Insertar un eje inoxidable de Ø8 mm a través de las torres. Montar en el mismo eje dos conjuntos independientes, con rodamientos 608ZZ y espaciadores de 1,5 mm:

- **Conjunto A:** eslabón 1 solidario a la polea conducida de 120T, accionada por el NEMA 34 mediante polea de 24T.
- **Conjunto B:** paquete doble independiente de poleas 50T + 20T. Recibe el movimiento del motor del codo en la base y lo redirige hacia el antebrazo para mantener constante la tensión de banda al elevar el hombro.

### 3. Codo — Joint 3

Montar el eje inoxidable de Ø8 mm en el extremo superior del eslabón 1 de 264,08 mm. Alojar el rodamiento 608ZZ en la cabeza dentada de 54T del eslabón 2.

### 4. Muñeca — Joints 4, 5 y 6

1. Instalar el NEMA 17 sobre el antebrazo para mover el bloque Joint 4 Pitch mediante banda y eje Ø8 mm con rodamientos 608ZZ.
2. Montar la horquilla Joint 5 Yaw con eje vertical Ø8 mm y dos rodamientos 608ZZ en tándem dentro del bloque Pitch; accionar con el servo RDS5180 de clase 80 kgf·cm.
3. Fijar el DS3240 de clase 40 kgf·cm al frente de la horquilla para el giro Roll. Apoyar la espiga frontal de la base del gripper en un rodamiento 608ZZ para reducir la carga radial sobre el eje del servo.

### 5. Efector final — Gripper

El prototipo utiliza tres garras accionadas por un tornillo impreso en 3D, con un elemento dentado en la entrada. Un servo DS3218 de clase 20 kgf·cm hace girar el tornillo para abrir y cerrar las garras; este conjunto sustituyó al husillo T8 con tuerca de latón del diseño inicial. Los tres ejes de las garras son de acero 6065, Ø8 mm, cortados y torneados. La fuerza calculada para el husillo T8 no aplica a este mecanismo.

## Comprobaciones antes de cerrar el ensamble

- Confirmar que cada eje y rodamiento esté alineado y que ninguna pieza impresa roce directamente contra un eje en rotación.
- Verificar tensión y alineación de bandas en todo el recorrido del hombro, codo y muñeca.
- Revisar el movimiento sin carga para detectar interferencias, juego, atascos o aflojamiento de fijaciones.
- Confirmar en CAD y en el prototipo que los cables no se tensen ni se pellizquen durante la articulación.
- La secuencia documenta el diseño reportado; no reemplaza instrucciones de montaje con cotas, pares de apriete ni planos de fabricación completos.

## Resultados observados en las pruebas
{: #resultados-pruebas }

En las pruebas por partes, las bandas se mantuvieron firmes sobre las poleas, estas giraron y la muñeca funcionó. Sin embargo, al integrar todos los componentes, el brazo no logró funcionar como un sistema completo.

<figure>
	<video controls preload="metadata" aria-label="Prueba de movimiento de la muñeca y el gripper">
		<source src="{{ '/assets/videos/prueba.mp4' | relative_url }}" type="video/mp4">
		Tu navegador no puede reproducir este video.
	</video>
	<figcaption>Prueba funcional de la muñeca y el gripper</figcaption>
</figure>

## Conclusión y reflexión final

El proyecto permitió diseñar, fabricar y probar distintos componentes del brazo, pero el funcionamiento de las partes por separado no garantizó que el sistema integrado funcionara. La integración final no fue exitosa, por lo que no se alcanzó el objetivo de operar el brazo completo.

Como reflexión, aprendimos que es necesario validar desde antes las conexiones mecánicas, eléctricas y de control entre los subsistemas, y reservar tiempo para hacer pruebas progresivas de integración. El resultado muestra que el proyecto avanzó en varias partes, pero también que aún hace falta depurar y probar el conjunto para conseguir un funcionamiento confiable.

## Archivos editables de Inventor y planos

La carpeta del proyecto conserva piezas y ensambles CAD de las etapas MKI, MKII y MKIII, además de los archivos de las bandas y la muñeca. También incluye planos de las placas de acrílico en PDF y DXF. Para abrir correctamente los ensambles `.iam`, conserva la estructura de carpetas junto con sus piezas `.ipt`.

<div class="stl-catalog">
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">ENSAMBLE GENERAL · MKIII</span>
		<strong><code>DUM-E_MKIII.iam</code></strong>
		<p>Ensamble general de Inventor guardado en la carpeta principal del proyecto CAD.</p>
		<a href="{{ '/Inventor/DUM-E/DUM-E_MKIII.iam' | relative_url }}" download>Descargar ensamble MKIII</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">ENSAMBLE · MKII</span>
		<strong><code>Dum-E_MKII.iam</code></strong>
		<p>Ensamble de la etapa MKII con sus piezas y subensambles asociados.</p>
		<a href="{{ '/Inventor/DUM-E/MKII/Dum-E_MKII.iam' | relative_url }}" download>Descargar ensamble MKII</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">PLANOS DE BASE · PDF Y DXF</span>
		<strong>Placas superior e inferior de acrílico</strong>
		<p>Archivos de consulta e intercambio para revisar las dos placas de la base.</p>
		<a href="{{ '/Inventor/DUM-E/Acrilico/base_abajo.pdf' | relative_url }}" download>Plano PDF · base inferior</a>
		<a href="{{ '/Inventor/DUM-E/Acrilico/base_abajo.dxf' | relative_url }}" download>Plano DXF · base inferior</a>
		<a href="{{ '/Inventor/DUM-E/Acrilico/base_arriba.pdf' | relative_url }}" download>Plano PDF · base superior</a>
		<a href="{{ '/Inventor/DUM-E/Acrilico/base_arriba.dxf' | relative_url }}" download>Plano DXF · base superior</a>
	</article>
</div>

<p class="control-web-source">
	<a href="https://github.com/diegomaarquez/reBotArm/tree/main/Inventor/DUM-E" target="_blank" rel="noopener noreferrer">Explorar la carpeta CAD completa en GitHub</a>
</p>

El repositorio contiene también los subensambles y componentes de cada etapa, incluidos archivos de poleas y bandas, muñeca, piezas `.stl` y modelos intercambiables. Al descargar un ensamble desde esta página, descarga también la carpeta CAD correspondiente para mantener disponibles sus referencias.

## Galería del proceso de diseño y ensamble

Las imágenes recorren el proyecto desde el modelado de la base y las transmisiones en Inventor hasta el prototipo ensamblado. Filtra por etapa o abre cualquier foto para verla ampliada y recorrer la galería.

<div class="assembly-gallery-toolbar">
	<p>Explora el proceso <span data-gallery-count data-gallery-unit="fotografías">10 fotografías</span></p>
	<div class="assembly-gallery-filters" role="group" aria-label="Filtrar fotos del proceso">
		<button type="button" data-gallery-filter="all" aria-pressed="true">Todas <span>10</span></button>
		<button type="button" data-gallery-filter="cad" aria-pressed="false">Diseño CAD <span>6</span></button>
		<button type="button" data-gallery-filter="ensamble" aria-pressed="false">Ensamble <span>3</span></button>
		<button type="button" data-gallery-filter="prototipo" aria-pressed="false">Prototipo final <span>1</span></button>
	</div>
</div>

<div class="assembly-gallery">
	<figure data-gallery-category="cad">
		<a href="{{ '/assets/proceso/base.png' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Diseño 3D de la base giratoria en Autodesk Inventor" aria-label="Ampliar el diseño 3D de la base">
			<img src="{{ '/assets/proceso/base.png' | relative_url }}" alt="Modelo CAD de la base con motores y transmisión" loading="lazy">
		</a>
		<figcaption>Modelado 3D de la base</figcaption>
	</figure>
	<figure data-gallery-category="cad">
		<a href="{{ '/assets/proceso/creacion_bandas.png' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Primer diseño de las bandas que transmiten movimiento al hombro" aria-label="Ampliar el primer diseño de las bandas del hombro">
			<img src="{{ '/assets/proceso/creacion_bandas.png' | relative_url }}" alt="Vista CAD inicial de las bandas de transmisión del hombro" loading="lazy">
		</a>
		<figcaption>Diseño de las bandas del hombro · primera vista</figcaption>
	</figure>
	<figure data-gallery-category="cad">
		<a href="{{ '/assets/proceso/creacion_bandas2.png' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Segunda vista del diseño de las bandas del hombro en Inventor" aria-label="Ampliar la segunda vista de las bandas del hombro">
			<img src="{{ '/assets/proceso/creacion_bandas2.png' | relative_url }}" alt="Vista lateral CAD de las bandas y poleas del hombro" loading="lazy">
		</a>
		<figcaption>Diseño de las bandas del hombro · segunda vista</figcaption>
	</figure>
	<figure data-gallery-category="cad">
		<a href="{{ '/assets/proceso/creacion_yaw_roll.png' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Proceso de diseño de los movimientos Yaw y Roll de la muñeca" aria-label="Ampliar el diseño CAD de la muñeca Yaw y Roll">
			<img src="{{ '/assets/proceso/creacion_yaw_roll.png' | relative_url }}" alt="Modelo CAD de la muñeca con los mecanismos Yaw y Roll" loading="lazy">
		</a>
		<figcaption>Diseño de la muñeca · Yaw y Roll</figcaption>
	</figure>
	<figure data-gallery-category="cad">
		<a href="{{ '/assets/proceso/diseno_roll_base.png' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Diseño de la base de montaje del servo para el movimiento Roll" aria-label="Ampliar el diseño de la base del servo Roll">
			<img src="{{ '/assets/proceso/diseno_roll_base.png' | relative_url }}" alt="Modelo CAD de la base del servo que acciona el Roll" loading="lazy">
		</a>
		<figcaption>Base del servo de Roll</figcaption>
	</figure>
	<figure data-gallery-category="cad">
		<a href="{{ '/assets/proceso/planos.jpg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Bocetos de la muñeca junto al hombro y codo modelados en Inventor" aria-label="Ampliar la foto de los bocetos y el modelo del brazo">
			<img src="{{ '/assets/proceso/planos.jpg' | relative_url }}" alt="Bocetos de la muñeca y modelo CAD del hombro y codo" loading="lazy">
		</a>
		<figcaption>Bocetos de la muñeca y CAD del hombro y codo</figcaption>
	</figure>
	<figure data-gallery-category="ensamble">
		<a href="{{ '/assets/proceso/ensamble_sin_base.jpg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Ensamble del brazo sin la base rotatoria" aria-label="Ampliar el ensamble del brazo sin base rotatoria">
			<img src="{{ '/assets/proceso/ensamble_sin_base.jpg' | relative_url }}" alt="Brazo robótico ensamblado sin la base rotatoria" loading="lazy">
		</a>
		<figcaption>Ensamble del brazo sin la base rotatoria</figcaption>
	</figure>
	<figure data-gallery-category="ensamble">
		<a href="{{ '/assets/proceso/gripper_ensamble.jpg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Proceso de ensamble del gripper en Autodesk Inventor" aria-label="Ampliar el proceso de ensamble CAD del gripper">
			<img src="{{ '/assets/proceso/gripper_ensamble.jpg' | relative_url }}" alt="Ensamble del gripper de tres garras en Autodesk Inventor" loading="lazy">
		</a>
		<figcaption>Ensamble del gripper en Inventor</figcaption>
	</figure>
	<figure data-gallery-category="ensamble">
		<a href="{{ '/assets/proceso/partes.jpeg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Piezas impresas en 3D, motores y servos antes del ensamble" aria-label="Ampliar la foto de las piezas impresas, motores y servos">
			<img src="{{ '/assets/proceso/partes.jpeg' | relative_url }}" alt="Piezas impresas en 3D, motores, servos y componentes del brazo" loading="lazy">
		</a>
		<figcaption>Piezas impresas, motores y servos</figcaption>
	</figure>
	<figure data-gallery-category="prototipo">
		<a href="{{ '/assets/proceso/resultado.jpg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Prototipo del brazo robótico ensamblado físicamente" aria-label="Ampliar la foto del prototipo final ensamblado">
			<img src="{{ '/assets/proceso/resultado.jpg' | relative_url }}" alt="Prototipo físico del brazo robótico ya ensamblado" loading="lazy">
		</a>
		<figcaption>Prototipo final ensamblado</figcaption>
	</figure>
</div>

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Materiales, fabricación y BOM](dum-e-materiales-seguridad.md)
- [Piezas STL impresas](dum-e-piezas-3d.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Inicio de D.U.M-E](index.md)
