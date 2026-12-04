---
layout: default
title: Código del control web
parent: D.U.M-E
nav_order: 10
---

# Código de la interfaz web del brazo

<div class="site-page-intro">
	<p class="site-eyebrow">SOFTWARE · HTML · JAVASCRIPT · WEBSOCKET</p>
	<p class="site-page-lead">Análisis de la interfaz web que envía consignas de movimiento al ESP32 y recursos para descargar el código fuente.</p>
</div>

<nav class="site-section-navigation" aria-label="Secciones del código de control web">
	<a href="#resumen">Resumen</a>
	<a href="#actuadores">Actuadores</a>
	<a href="#protocolo">Conexión y protocolo</a>
	<a href="#simulacion">Simulación</a>
	<a href="#seguridad">Seguridad</a>
</nav>

## Resumen
{: #resumen }

El archivo <a href="{{ '/assets/codigos/control_brazo_web.html' | relative_url }}" download><code>control_brazo_web.html</code></a> implementa la interfaz del operador en un único documento HTML. Combina la estructura de la página, estilos CSS y JavaScript; usa Tailwind CSS y las fuentes Inter/JetBrains Mono desde CDN para una presentación responsiva.

<div class="control-web-summary">
	<div class="control-web-summary__heading">
		<span class="control-web-summary__eyebrow">CLIENTE WEB · WEBSOCKET · 6 ACTUADORES</span>
		<h3>Del navegador al movimiento</h3>
		<p>La página envía consignas de ángulo al servidor WebSocket del ESP32. El firmware recibe esos mensajes y debe traducirlos a señales para los drivers y servomotores.</p>
	</div>
	<div class="control-web-summary__grid">
		<div><strong>Conexión</strong><span>ESP32 en modo Access Point</span></div>
		<div><strong>Dirección inicial</strong><span><code>ws://192.168.4.1:81</code></span></div>
		<div><strong>Rango de interfaz</strong><span>0°–300° por actuador</span></div>
		<div><strong>Mensaje</strong><span><code>{"actuador": id, "angulo": grados}</code></span></div>
	</div>
</div>

<div class="control-web-flow" aria-label="Flujo de una orden de movimiento">
	<div class="control-web-flow__step control-web-flow__step--operator">
		<span>01</span><strong>Operador</strong><small>Elige actuador y ángulo</small>
	</div>
	<div class="control-web-flow__connector" aria-hidden="true">→</div>
	<div class="control-web-flow__step control-web-flow__step--browser">
		<span>02</span><strong>Navegador</strong><small>Valida y crea el JSON</small>
	</div>
	<div class="control-web-flow__connector" aria-hidden="true">→</div>
	<div class="control-web-flow__step control-web-flow__step--network">
		<span>03</span><strong>WebSocket</strong><small>Envía la consigna</small>
	</div>
	<div class="control-web-flow__connector" aria-hidden="true">→</div>
	<div class="control-web-flow__step control-web-flow__step--robot">
		<span>04</span><strong>ESP32 / brazo</strong><small>Firmware procesa la orden</small>
	</div>
</div>

## Actuadores y controles
{: #actuadores }

La interfaz construye seis tarjetas y mantiene el ángulo objetivo de cada actuador en el navegador:

<div class="control-web-table-shell">

| ID enviado | Etiqueta de la interfaz | Controles |
|---:|---|---|
| 1 | Base | Deslizador, entrada numérica y ajuste de ±5°. |
| 2 | Hombro | Deslizador, entrada numérica y ajuste de ±5°. |
| 3 | Codo | Deslizador, entrada numérica y ajuste de ±5°. |
| 4 | Muñeca Pitch | Deslizador, entrada numérica y ajuste de ±5°. |
| 5 | Muñeca Roll | Deslizador, entrada numérica y ajuste de ±5°. |
| 6 | Efector / Pinza | Deslizador, entrada numérica y ajuste de ±5°. |

</div>

El deslizador envía actualizaciones con un intervalo mínimo de 45 ms y conserva un envío pendiente para transmitir el valor más reciente. Los campos numéricos y botones de ajuste fino envían el cambio inmediatamente. El código convierte los valores a enteros; una entrada no numérica se convierte en 0°. Los valores se limitan localmente al intervalo 0°–300°. Esto no verifica el recorrido mecánico real, por lo que el firmware también debe validar rangos seguros específicos para cada articulación.

## Correspondencia con el prototipo

La interfaz asigna los IDs 1–6 a base, hombro, codo, muñeca Pitch, muñeca Roll y gripper. El firmware RP2040 publicado asigna los IDs 4–6 a gripper, muñeca 1 y muñeca 2, respectivamente; por tanto, las etiquetas de la interfaz y las salidas físicas no coinciden. Además, el diseño mecánico documenta seis articulaciones más el actuador del gripper. No usar la interfaz para mover el prototipo hasta confirmar y unificar la tabla de actuadores, sus salidas y los límites.

## Conexión y protocolo
{: #protocolo }

1. El usuario configura la IP y el puerto; los valores iniciales son `192.168.4.1` y `81`.
2. La página abre una conexión WebSocket sin cifrado (`ws://`) con el ESP32.
3. Mientras no hay conexión, bloquea los controles de movimiento.
4. Al mover un actuador, envía un objeto JSON con su ID y ángulo:

   ```json
   {"actuador": 3, "angulo": 150}
   ```

5. Los mensajes recibidos desde el ESP32 se muestran como texto en la consola. La página no interpreta una respuesta estructurada ni confirma que el motor haya alcanzado la posición solicitada.

El código del navegador no configura el Access Point ni implementa el servidor WebSocket ni el control de motores. Esa parte está implementada en el ESP32 mediante `boot_esp.py`: valida los IDs y ángulos, crea la trama JSON y la transmite por UART al RP2040. El RP2040 recibe la trama en `main_rasp.py` y controla los actuadores 4–6 definidos en `boot_rasp.py`.

## Simulación, estado y reconexión
{: #simulacion }

<div class="control-web-feature-grid">
	<div class="control-web-feature control-web-feature--violet">
		<span class="control-web-feature__icon" aria-hidden="true">◉</span>
		<strong>Modo Simulación</strong>
		<p>Prueba la interfaz sin hardware. Los mensajes solo aparecen en la consola; no se transmiten al brazo.</p>
	</div>
	<div class="control-web-feature control-web-feature--green">
		<span class="control-web-feature__icon" aria-hidden="true">●</span>
		<strong>Estado y consola</strong>
		<p>Indicador de conexión y registro de eventos TX/RX con hora para seguir la comunicación.</p>
	</div>
	<div class="control-web-feature control-web-feature--orange">
		<span class="control-web-feature__icon" aria-hidden="true">↻</span>
		<strong>Reconexión automática</strong>
		<p>Reintenta cada 3 segundos hasta 30 segundos. Puede cancelarse desde la interfaz; la simulación permite probar la caída.</p>
	</div>
</div>

## Seguridad y límites
{: #seguridad }

<div class="control-web-warning">
	<strong>El botón “Paro / Reset” envía una consigna de posición.</strong>
	<p>Al pulsarlo, la página envía el ángulo 0° a los seis actuadores. El resultado depende de que el ESP32 reciba y procese correctamente esos mensajes.</p>
</div>

La conexión usa `ws://` sin autenticación ni cifrado en el HTML. Úsala solo en una red local controlada; no expongas el servidor WebSocket a Internet ni a redes públicas. La simulación tampoco demuestra que el firmware o los límites mecánicos funcionen.

<p class="control-web-source">
	<a href="{{ '/assets/codigos/control_brazo_web.html' | relative_url }}" download>Descargar el código fuente de la interfaz web</a>
</p>

## Navegación del proyecto

- [Etapa de control](dum-e-etapa-control.md)
- [Piezas STL impresas](dum-e-piezas-3d.md)
- [Código ESP32](dum-e-codigo-esp.md)
- [Código RP2040](dum-e-codigo-rp2040.md)
- [Etapa de potencia](dum-e-etapa-potencia.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Inicio de D.U.M-E](index.md)
