---
layout: default
title: Etapa de control
parent: D.U.M-E
nav_order: 8
---

# Etapa de control

<div class="site-page-intro">
	<p class="site-eyebrow">ELECTRÓNICA · MICROCONTROLADORES · SEÑALES DE ACTUACIÓN</p>
	<p class="site-page-lead">Arquitectura de control basada en el DualMCU ESP32 + RP2040 de UNIT DevLab y su conexión con drivers, servomotores y sensores.</p>
</div>

<nav class="site-section-navigation" aria-label="Secciones de la etapa de control">
	<a href="#plataforma">Plataforma</a>
	<a href="#distribucion">Distribución de señales</a>
	<a href="#conexion">Conexión con actuadores</a>
	<a href="{{ '/dum-e-codigo-control-web/' | relative_url }}">Código de control web</a>
	<a href="{{ '/dum-e-codigo-esp/' | relative_url }}">Código ESP32</a>
	<a href="{{ '/dum-e-codigo-rp2040/' | relative_url }}">Código RP2040</a>
	<a href="#archivos">Diagrama, Gerber y 3D</a>
	<a href="#comprobaciones">Comprobaciones</a>
</nav>

## Plataforma de control
{: #plataforma }

El microcontrolador instalado es el **DualMCU ESP32 + RP2040 – UNIT DevLab**. Integra dos plataformas de desarrollo independientes en una sola placa. Los archivos correspondientes a esta etapa están en `assets/PCB_Control/`.

| Procesador | Uso previsto |
|---|---|
| ESP32 | Crea el Access Point, sirve la comunicación WebSocket y recibe los mensajes JSON de la interfaz web. |
| RP2040 | Recibe por UART los comandos enviados por el ESP32 y controla los servomotores asignados a los actuadores 4, 5 y 6. |

La comunicación final usa WebSocket entre navegador y ESP32, y UART entre ESP32 y RP2040. El funcionamiento completo está explicado por separado en [Código ESP32](dum-e-codigo-esp.md) y [Código RP2040](dum-e-codigo-rp2040.md). Los componentes de potencia y los límites mecánicos deben validarse antes de operar.

## Distribución de señales
{: #distribucion }

La etapa de control recibe alimentación lógica separada de las fuentes de potencia de los actuadores. El diseño distribuye señales hacia los drivers y servomotores; sin embargo, el firmware publicado del RP2040 solo genera PWM para los servos de los actuadores 4–6 y todavía no implementa señales STEP/DIR para los motores NEMA.

| Ruta | Señal |
|---|---|
| DualMCU → DRV8825 | STEP y DIR |
| DualMCU → DRV8825 | EN/Habilitación |
| DualMCU → RDS5180 | Señal PWM de Yaw |
| DualMCU → DS3240 / DS3218 | Señales PWM de Roll y gripper |
| Fuente o interfaz → DualMCU | Alimentación lógica y puesta a cero |

Los niveles eléctricos deben coincidir con las entradas aceptadas por los controladores y servomotores. Si la salida lógica no tiene el nivel adecuado, debe usarse aislamiento o acondicionamiento antes de conectar el sistema.

## Conexión con los actuadores
{: #conexion }

### NEMA 17

El diseño conecta cada uno de los tres DRV8825 a un canal de la segunda fuente de 12 V y reserva señales STEP y DIR desde el controlador. El firmware publicado todavía no genera esas señales, por lo que la configuración documentada del hardware no equivale a control funcional de los NEMA. Cada canal alimenta exclusivamente el VMOT/VM y GND del driver correspondiente:

- Base — NEMA 17 con DRV8825.
- Codo — NEMA 17 con DRV8825.
- Pitch — NEMA 17 con DRV8825.

Cada driver recibe también ENABLE, RESET y SLEEP según el cableado real. La configuración de microstepping y el ajuste de corriente deben documentarse para reproducir el movimiento.

### NEMA 34

El DualMCU genera las señales de control del driver del NEMA 34. La potencia del motor procede de 24 V mediante el step-up alimentado por el canal 3 de la primera fuente. Mantener separadas las señales lógicas de la corriente del motor.

### Servomotores

- RDS5180 de 80 kgf·cm para Yaw: alimentación de 5 V desde el step-down del canal 1 de la fuente 1 y señal PWM del DualMCU.
- DS3240 de 40 kgf·cm para Roll: alimentación compartida de 5 V desde el step-down del canal 2.
- DS3218 de 20 kgf·cm para gripper: alimentación compartida de 5 V desde el mismo step-down del canal 2 y señal PWM independiente.

Los cables de señal, alimentación y GND deben mantenerse cortos y con suficiente sección para las corrientes pico. No alimentar servomotores directamente desde los pines GPIO del DualMCU.

## Archivos de la PCB de control
{: #archivos }

### Diagrama eléctrico

El diagrama de la PCB muestra el DualMCU UNIT conectado a bloques de terminales y distribuye las señales hacia los drivers y actuadores. Los terminales reciben las conexiones de control, alimentación y tierra representadas en el esquema.

<a class="pcb-diagram-link" href="{{ '/assets/PCB_Control/Con_Diagrama.jpg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Diagrama eléctrico de la PCB de control" aria-label="Ver diagrama eléctrico de la PCB de control a tamaño completo">
	<img src="{{ '/assets/PCB_Control/Con_Diagrama.jpg' | relative_url }}" alt="Diagrama eléctrico de la PCB de control para el DualMCU" loading="lazy">
</a>

### Vista Gerber

El diseño contiene dos caras de cobre. Las vistas siguientes permiten revisar la distribución física de pistas y componentes antes del montaje.

<div class="pcb-control-gerber-grid">
	<figure>
		<a class="pcb-diagram-link" href="{{ '/assets/PCB_Control/Con_Cara_Superior.jpg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Cara superior — vista Gerber de la PCB de control" aria-label="Ver cara superior de la PCB de control">
			<img src="{{ '/assets/PCB_Control/Con_Cara_Superior.jpg' | relative_url }}" alt="Cara superior y distribución de pistas de la PCB de control" loading="lazy">
		</a>
		<figcaption>Cara superior</figcaption>
	</figure>
	<figure>
		<a class="pcb-diagram-link" href="{{ '/assets/PCB_Control/Con_Cara_Inferior.jpg' | relative_url }}" data-lightbox-trigger data-lightbox-caption="Cara inferior — vista Gerber de la PCB de control" aria-label="Ver cara inferior de la PCB de control">
			<img src="{{ '/assets/PCB_Control/Con_Cara_Inferior.jpg' | relative_url }}" alt="Cara inferior y distribución de pistas de la PCB de control" loading="lazy">
		</a>
		<figcaption>Cara inferior</figcaption>
	</figure>
</div>

Las vistas representan el diseño terminado de las caras de cobre, no una fabricación certificada. Deben contrastarse con el diagrama eléctrico y las asignaciones reales de pines antes de soldar componentes o aplicar potencia.

### Modelo 3D

<section class="pcb-stl-viewer" data-stl-viewer data-model-url="{{ '/assets/PCB_Control/Con_3d.glb' | relative_url }}" aria-label="Visor interactivo de la PCB de control">
	<div class="pcb-stl-viewer__viewport">
		<canvas class="pcb-stl-viewer__canvas" aria-label="Modelo 3D de la PCB de control" role="img"></canvas>
		<p class="pcb-stl-viewer__status" data-viewer-status aria-live="polite">Cargando el modelo 3D...</p>
	</div>
	<div class="pcb-stl-viewer__controls" role="group" aria-label="Controles del modelo 3D">
		<button type="button" data-viewer-action="zoom-out" aria-label="Alejar" title="Alejar">−</button>
		<button type="button" data-viewer-action="zoom-in" aria-label="Acercar" title="Acercar">+</button>
		<button type="button" data-viewer-action="reset" aria-label="Restablecer vista" title="Restablecer vista">Restablecer vista</button>
		<a class="pcb-stl-viewer__download" href="{{ '/assets/PCB_Control/Con_3d.glb' | relative_url }}" download>Descargar GLB</a>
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
<script type="module" src="{{ '/assets/js/pcb-stl-viewer.js' | relative_url }}?v=5"></script>

## Comprobaciones antes de operar
{: #comprobaciones }

Las observaciones de movimiento del prototipo y el diagnóstico asociado están en el <a href="{{ '/dum-e-diseno-ensamble/index.html#resultados-pruebas' | relative_url }}">registro de pruebas de ensamble</a>.

- Confirmar qué núcleo ejecuta el firmware y qué tareas controla cada procesador.
- Registrar los pines de STEP, DIR, ENABLE y PWM utilizados.
- Verificar sentido de giro, límites articulares y referencia de homing.
- Ajustar la corriente de los DRV8825 con el motor desconectado o bajo carga reducida.
- Comprobar niveles lógicos, tierra común y compatibilidad PWM.
- Medir tensión estable de 5 V y 24 V bajo movimiento simultáneo.
- Ejecutar una prueba sin carga antes de integrar la carga nominal.

## Navegación del proyecto

- [Control y seguridad](dum-e-control-seguridad.md)
- [Etapa de potencia](dum-e-etapa-potencia.md)
- [Código ESP32](dum-e-codigo-esp.md)
- [Código RP2040](dum-e-codigo-rp2040.md)
- [Código del control web](dum-e-codigo-control-web.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Inicio de D.U.M-E](index.md)
