---
layout: default
title: Código RP2040
parent: D.U.M-E
nav_order: 12
---

# Código del RP2040

<div class="site-page-intro">
	<p class="site-eyebrow">MICROPYTHON · UART · PWM · SERVOMOTORES</p>
	<p class="site-page-lead">Firmware del RP2040 que recibe comandos JSON desde el ESP32 y genera PWM para tres servomotores.</p>
</div>

<nav class="site-section-navigation" aria-label="Secciones del código RP2040">
	<a href="#funcion">Función</a>
	<a href="#arranque">Arranque</a>
	<a href="#recepcion">Recepción UART</a>
	<a href="#servos">Asignación PWM</a>
	<a href="#salidas-pwm">Salidas PWM</a>
</nav>

## Función dentro del sistema
{: #funcion }

El RP2040 es el receptor de órdenes del lado de ejecución del DualMCU. Interpreta cada línea UART producida por el ESP32 y asocia el actuador con un servomotor:

| Actuador | Identificación | Salida PWM |
|---|---|---|
| 4 | Gripper | Pin 15 |
| 5 | Muñeca 1 | Pin 11 |
| 6 | Muñeca 2 | Pin 3 |

## Arranque y configuración
{: #arranque }

El archivo <a href="{{ '/assets/codigos/boot_rasp.py' | relative_url }}" download><code>boot_rasp.py</code></a> prepara el RP2040:

- Configura UART 0 a 115000 baudios.
- Define el pin 0 como TX y el pin 1 como RX.
- Configura los pines 15, 11 y 3 como PWM a 50 Hz.
- Lleva los tres servomotores a 150° al iniciar.
- Informa por consola que el RP2040 está esperando comandos.

La función `set_servo_angle()` convierte grados a un ciclo de trabajo de 16 bits:

```python
duty_cycle = int(1638 + (angle / 360) * 8191)
servo.duty_u16(duty_cycle)
```

La conversión rechaza ángulos menores que 0° o mayores que 300° antes de aplicar el PWM.

## Recepción de órdenes UART
{: #recepcion }

El archivo <a href="{{ '/assets/codigos/main_rasp.py' | relative_url }}" download><code>main_rasp.py</code></a> ejecuta el bucle principal cada 10 ms:

```text
¿Hay datos UART?
  Sí → Leer una línea
       → Decodificar JSON
       → Extraer actuador y ángulo
       → Ejecutar la asignación correspondiente
  No → Esperar nuevamente
```

También registra los datos originales y los errores si una trama no puede convertirse en texto o JSON.

## Asignación de actuadores
{: #servos }

- El actuador 4 mueve el servo de gripper en el pin 15.
- El actuador 5 mueve el primer servo de muñeca en el pin 11.
- El actuador 6 mueve el segundo servo de muñeca en el pin 3.

El PWM usa 50 Hz, apropiado para muchos servomotores convencionales. Sin embargo, el recorrido real puede diferir de la conversión lineal usada por el código y debe calibrarse contra cada modelo instalado.

## Salidas PWM
{: #salidas-pwm }

El programa configura tres salidas PWM a 50 Hz para los servomotores de gripper y muñeca. Al iniciar, lleva cada salida a una posición de referencia de 150°.

## Archivos del RP2040
{: #archivos }

<p class="control-web-source">
	<a href="{{ '/assets/codigos/boot_rasp.py' | relative_url }}" download>Descargar boot_rasp.py</a>
</p>

<p class="control-web-source">
	<a href="{{ '/assets/codigos/main_rasp.py' | relative_url }}" download>Descargar main_rasp.py</a>
</p>

## Navegación del proyecto

- [Código ESP32](dum-e-codigo-esp.md)
- [Código del control web](dum-e-codigo-control-web.md)
- [Etapa de control](dum-e-etapa-control.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Inicio de D.U.M-E](index.md)
