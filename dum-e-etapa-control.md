---
layout: default
title: Etapa de control
parent: D.U.M-E
nav_order: 7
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
	<a href="#comprobaciones">Comprobaciones</a>
</nav>

## Plataforma de control
{: #plataforma }

El microcontrolador instalado es el **DualMCU ESP32 + RP2040 – UNIT DevLab**. Integra dos plataformas de desarrollo independientes en una sola placa:

| Procesador | Uso previsto |
|---|---|
| ESP32 | Comunicaciones, interfaz y coordinación externa. |
| RP2040 | Generación determinista de señales de control y ejecución de rutinas locales. |

La distribución final de funciones entre ESP32 y RP2040 debe confirmarse contra el firmware instalado. No se atribuyen todavía pines, bibliotecas, protocolo de comunicación, interfaz de usuario ni asignación de tareas sin documentación del programa real.

## Distribución de señales
{: #distribucion }

La etapa de control recibe alimentación lógica separada de las fuentes de potencia de los actuadores. Las órdenes se traducen en señales eléctricas que atraviesan la PCB de potencia antes de llegar a los drivers y servomotores.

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

La etapa de control genera STEP y DIR hacia cada uno de los tres DRV8825. Cada canal de la segunda fuente de 12 V alimenta exclusivamente el VMOT/VM y GND del driver correspondiente:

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

## Comprobaciones antes de operar
{: #comprobaciones }

- Confirmar qué núcleo ejecuta el firmware y qué tareas controla cada procesador.
- Registrar los pines de STEP, DIR, ENABLE y PWM utilizados.
- Verificar sentido de giro, límites articulares y referencia de homing.
- Ajustar la corriente de los DRV8825 con el motor desconectado o bajo carga reducida.
- Comprobar niveles lógicos, tierra común y compatibilidad PWM.
- Medir tensión estable de 5 V y 24 V bajo movimiento simultáneo.
- Añadir un paro de emergencia físico que interrumpa la energía de todos los actuadores.
- Ejecutar una prueba sin carga antes de integrar la carga nominal.

## Navegación del proyecto

- [Control y seguridad](dum-e-control-seguridad.md)
- [Etapa de potencia](dum-e-etapa-potencia.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Inicio de D.U.M-E](index.md)
