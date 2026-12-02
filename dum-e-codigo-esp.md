---
layout: default
title: Código ESP32
parent: D.U.M-E
nav_order: 11
---

# Código del ESP32

<div class="site-page-intro">
	<p class="site-eyebrow">MICROPYTHON · WEBSOCKET · ACCESS POINT · UART</p>
	<p class="site-page-lead">Firmware de comunicación del ESP32: crea la red local, recibe órdenes JSON y las envía al RP2040.</p>
</div>

<nav class="site-section-navigation" aria-label="Secciones del código ESP32">
	<a href="#funcion">Función</a>
	<a href="#arranque">Arranque</a>
	<a href="#websocket">Servidor WebSocket</a>
	<a href="#uart">Traducción UART</a>
	<a href="#archivos">Archivos</a>
</nav>

## Función dentro del sistema
{: #funcion }

El ESP32 actúa como puente de comunicación. Recibe consignas desde la interfaz web mediante WebSocket y las retransmite al RP2040 mediante UART.

```text
Navegador
    ↓ WebSocket
ESP32
    ↓ UART 115000 baudios
RP2040
    ↓ PWM
Servomotores
```

No genera señales PWM ni controla directamente los servomotores o drivers dentro del firmware disponible.

## Arranque y configuración
{: #arranque }

El archivo <a href="{{ '/assets/codigos/boot_esp.py' | relative_url }}" download><code>boot_esp.py</code></a> configura el arranque:

- Inicializa un LED RGB en los pines 4, 26 y 25.
- Abre UART 1 a 115000 baudios con TX en el pin 17 y RX en el pin 16.
- Desactiva el registro de depuración del ESP y libera memoria.
- Crea un Access Point llamado `MicroPython-AP` con contraseña `123456789`.
- Espera a que la red esté activa y muestra su dirección IP.
- Deja el LED en rojo mientras no existe una conexión WebSocket.

## Servidor WebSocket
{: #websocket }

El ESP32 abre un socket TCP en el puerto 81 y ejecuta el enlace WebSocket manualmente:

1. Ejecuta el `listen` del socket y acepta una conexión.
2. Lee la petición HTTP del cliente.
3. Busca la cabecera `Sec-WebSocket-Key`.
4. Genera `Sec-WebSocket-Accept` con SHA-1 y el identificador mágico de WebSocket.
5. Responde con estado HTTP `101 Switching Protocols`.
6. Cambia el LED a verde cuando la conexión queda establecida.

La función `leer_mensaje_ws()` lee el tamaño del paquete, obtiene la máscara del cliente y aplica XOR para reconstruir los datos JSON. Una desconexión u un mensaje de cierre termina el bucle de lectura.

## Traducción y validación UART
{: #uart }

Cada mensaje esperado debe contener las claves `actuador` y `angulo`. Por ejemplo:

```json
{"actuador": 5, "angulo": 150}
```

La función `mover_actuador()` verifica:

- Que el ID esté entre 1 y 6.
- Que el ángulo esté entre 0° y 300°.
- Que el comando sea serializado como JSON.
- Que la trama termine con `\n` para que el receptor pueda leerla como una línea.

Después escribe la trama por UART hacia el RP2040. Un valor fuera de rango se rechaza y se informa por consola.

<div class="control-web-warning">
	<strong>Validación local, no límite mecánico certificado.</strong>
	<p>Las restricciones 0°–300° pertenecen al firmware mostrado. Antes de operar deben añadirse límites reales, método de homing y restricciones específicas para cada articulación.</p>
</div>

## Archivos del ESP32
{: #archivos }

<p class="control-web-source">
	<a href="{{ '/assets/codigos/boot_esp.py' | relative_url }}" download>Descargar boot_esp.py</a>
</p>

<p class="control-web-source">
	<a href="{{ '/assets/codigos/main_esp.py' | relative_url }}" download>Descargar main_esp.py</a>
</p>

El archivo `boot_esp.py` contiene la implementación completa del Access Point, el servidor WebSocket y el bucle de recepción conectado. `main_esp.py` es un bucle secundario mostrado en el proyecto: repite la recepción mediante MicroPython, por lo que ambos archivos deben revisarse antes de cargarlos para evitar duplicar o sobrescribir el bucle principal.

## Navegación del proyecto

- [Código del control web](dum-e-codigo-control-web.md)
- [Código RP2040](dum-e-codigo-rp2040.md)
- [Etapa de control](dum-e-etapa-control.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Inicio de D.U.M-E](index.md)
