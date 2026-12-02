---
layout: default
title: PCB de potencia
parent: D.U.M-E
nav_order: 7
---

# PCB de potencia del brazo

<div class="site-page-intro">
	<p class="site-eyebrow">ELECTRÓNICA · ALIMENTACIÓN · CONTROL DE ACTUADORES</p>
	<p class="site-page-lead">Diagrama eléctrico, mapa de pistas y modelo tridimensional de la PCB diseñada para integrar la alimentación y las señales de potencia del brazo.</p>
</div>

<nav class="site-section-navigation" aria-label="Secciones de la PCB de potencia">
	<a href="#diagrama-electrico">Diagrama eléctrico</a>
	<a href="#mapa-pcb">Mapa de la PCB</a>
	<a href="#modelo-3d">Modelo 3D</a>
</nav>

## Diagrama eléctrico
{: #diagrama-electrico }

El diagrama representa la conexión de la etapa de potencia basada en el módulo **Pololu Breakout DRV8825**. Se distingue la alimentación de potencia y la alimentación lógica:

- **+12 V** y **GND_Power** para la etapa de potencia del motor.
- **PWR_5V** y **GND_Logic** como referencia de alimentación y tierra lógica.
- Conexiones de control **EN, RST, SLP, STEP y DIR**.
- Salidas de corriente hacia el motor, identificadas en el diagrama como **A1, A2, B1 y B2**.
- Terminales tornillo para la entrada de señal y alimentación, así como para el motor.

<a class="pcb-diagram-link" href="{{ '/assets/PCB_Potencia/Pot_Diagrama.png' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Diagrama eléctrico de la PCB de potencia" aria-label="Ver diagrama eléctrico a tamaño completo">
	<img src="{{ '/assets/PCB_Potencia/Pot_Diagrama.png' | relative_url }}" alt="Diagrama eléctrico de la PCB de potencia con Pololu Breakout DRV8825" loading="lazy">
</a>

Antes de energizar el conjunto, comprobar que el diseño y la configuración real coincidan con la versión instalada del driver. Verificar límite de corriente, selección de pasos, tensión del motor, polaridad de las terminales y separación entre GND lógico y GND de potencia según las recomendaciones del fabricante.

## Distribución real de la etapa de potencia

El prototipo utiliza dos fuentes conmutadas de 12 V y 50 A, cada una con tres canales:

| Fuente | Canal / conversor | Actuadores o carga |
|---|---|---|
| Fuente 1 | Canal 1 → step-down 5 V, 3 A | RDS5180 de 80 kgf·cm — Yaw |
| Fuente 1 | Canal 2 → step-down 5 V, 3 A | DS3218 de 40 kgf·cm — Roll y DS3218 de 20 kgf·cm — gripper |
| Fuente 1 | Canal 3 → step-up 12 V a 24 V | Motor NEMA 34 del hombro |
| Fuente 2 | Canal 1 → DRV8825 | NEMA 17 de la base |
| Fuente 2 | Canal 2 → DRV8825 | NEMA 17 del codo |
| Fuente 2 | Canal 3 → DRV8825 | NEMA 17 del Pitch |

El canal 1 de la fuente 1 se convierte a 5 V y 3 A y alimenta exclusivamente el RDS5180 de Yaw, porque su consumo nominal o pico es mayor que el de los DS3218. El canal 2 tiene un segundo step-down de 5 V y 3 A que comparte su salida positiva entre el DS3218 de 40 kgf·cm de Roll y el DS3218 de 20 kgf·cm del gripper. Las tres cargas negativas deben quedar referenciadas al GND definido por el diseño de control.

El canal 3 de la fuente 1 permanece separado y alimenta el step-up de 12 V a 24 V. La salida positiva de 24 V alimenta el NEMA 34 del hombro; la negativa regresa a GND de potencia. Cada canal de la fuente 2 entrega 12 V directamente a VMOT/VM y GND del DRV8825 correspondiente. Las señales STEP, DIR y EN llegan desde el controlador a cada driver y deben compartir la referencia lógica correcta.

No conectar las salidas de los reguladores ni los canales en paralelo sin verificar que la topología lo permita. Comprobar la tensión y la capacidad bajo movimiento simultáneo, especialmente en el grupo compartido de 5 V del canal 2.

## Mapa de pistas de la PCB
{: #mapa-pcb }

La imagen siguiente presenta el diseño terminado de la PCB, mostrado como mapa de pistas y planos. Las zonas rojas y azules representan cobre en caras opuestas del tablero y permiten revisar la distribución de señales, conectores y rutas de alimentación.

<a class="pcb-diagram-link" href="{{ '/assets/PCB_Potencia/Pot_PCB.png' | relative_url }}" data-lightbox-trigger data-lightbox-caption="PCB de potencia fabricada y mapa de pistas" aria-label="Ver mapa de pistas de la PCB a tamaño completo">
	<img src="{{ '/assets/PCB_Potencia/Pot_PCB.png' | relative_url }}" alt="Mapa de pistas de la PCB de potencia del brazo" loading="lazy">
</a>

El mapa muestra:

- Terminales numerados para las señales de entrada y los bloques de alimentación.
- Conexiones hacia el módulo Pololu Breakout DRV8825.
- Rutas separadas para +12 V, tierra de potencia y tierra lógica.
- Terminales de salida a los pasos del motor.
- Distribución del cobre y orificios de montaje.

La orientación física de los conectores, puentes y componentes debe verificarse con el ensamble real antes de soldar o instalar el módulo.

## Modelo 3D
{: #modelo-3d }

<section class="pcb-stl-viewer" data-stl-viewer data-model-url="{{ '/assets/PCB_Potencia/Pot_3d.glb' | relative_url }}" aria-label="Visor interactivo de la PCB de potencia">
	<div class="pcb-stl-viewer__viewport">
		<canvas class="pcb-stl-viewer__canvas" aria-label="Modelo 3D de la PCB de potencia" role="img"></canvas>
		<p class="pcb-stl-viewer__status" data-viewer-status aria-live="polite">Cargando el modelo 3D...</p>
	</div>
	<div class="pcb-stl-viewer__controls" role="group" aria-label="Controles del modelo 3D">
		<button type="button" data-viewer-action="zoom-out" aria-label="Alejar" title="Alejar">−</button>
		<button type="button" data-viewer-action="zoom-in" aria-label="Acercar" title="Acercar">+</button>
		<button type="button" data-viewer-action="reset" aria-label="Restablecer vista" title="Restablecer vista">Restablecer vista</button>
		<a class="pcb-stl-viewer__download" href="{{ '/assets/PCB_Potencia/Pot_3d.glb' | relative_url }}" download>Descargar GLB</a>
	</div>
</section>

<script type="importmap">
	{
		"imports": {
			"three": "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js",
			"three/addons/": "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/"
		}
	}
</script>
<script type="module" src="{{ '/assets/js/pcb-stl-viewer.js' | relative_url }}?v=4"></script>

El modelo GLB permite revisar la geometría, distribución de componentes y zonas de montaje. La representación 3D no sustituye la revisión eléctrica ni el diagrama de conexiones.

## Integración y comprobaciones

- Identificar cada conector según el diagrama antes de aplicar tensión.
- Confirmar polaridad de +12 V y GND en el terminal J5.
- Ajustar el límite de corriente del DRV8825 al motor instalado.
- Comprobar la selección de microstepping y las señales STEP/DIR.
- Mantener un E-stop físico que interrumpa la alimentación de los actuadores.
- Realizar una prueba inicial sin carga y con corriente reducida.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Materiales, fabricación y BOM](dum-e-materiales-seguridad.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Inicio de D.U.M-E](index.md)
