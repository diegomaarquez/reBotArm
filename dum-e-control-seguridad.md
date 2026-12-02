---
layout: default
title: Control y seguridad
parent: D.U.M-E
nav_order: 6
---

# Control electrónico y seguridad

<div class="site-page-intro">
	<p class="site-eyebrow">ELECTRÓNICA · CINEMÁTICA · PROTOCOLO OPERATIVO</p>
	<p class="site-page-lead">Arquitectura real de alimentación y control del prototipo, junto con los límites de seguridad que deben resolverse antes de operar el brazo.</p>
</div>

## Alimentación y etapa de potencia

Arquitectura real de alimentación y control:

| Subsistema | Configuración instalada |
|---|---|
| Motores paso a paso | NEMA 34 para hombro y tres NEMA 17 para base, codo y Pitch. |
| Fuente 1 — 12 V, 50 A, 3 canales | Canal 1 alimenta el step-down del RDS5180 de 80 kgf·cm. Canal 2 alimenta el step-down que distribuye 5 V al DS3240 de 40 kgf·cm y al DS3218 de 20 kgf·cm. Canal 3 alimenta el step-up de 12 V a 24 V del NEMA 34. |
| Fuente 2 — 12 V, 50 A, 3 canales | Cada canal entrega 12 V directamente a un DRV8825: base, codo o Pitch, alimentando los tres NEMA 17. |
| Servomotores | RDS5180 (80 kgf·cm) en Yaw, DS3240 (40 kgf·cm) en Roll y DS3218 (20 kgf·cm) para el gripper. |
| Controlador maestro | DualMCU ESP32 + RP2040 – UNIT DevLab. Se detalla en [Etapa de control](dum-e-etapa-control.md). |
| Referencia eléctrica | Mantener las tierras comunes y separaciones adecuadas entre control, servos y potencia según el diseño real. |

**Fuente 1:** el canal 1 sale a 12 V hacia un step-down configurado a 5 V y 3 A; su salida positiva alimenta únicamente el RDS5180 de 80 kgf·cm de Yaw y su negativa comparte GND con el resto del sistema de control. El canal 2 sale a otro step-down de 5 V y 3 A; su salida positiva se divide entre el DS3240 de 40 kgf·cm de Roll y el DS3218 de 20 kgf·cm del gripper. Separar o verificar el consumo pico de ambos servomotores, ya que comparten ese regulador. El canal 3 entrega 12 V al step-up configurado a 24 V; la salida positiva alimenta el NEMA 34 del hombro y la negativa vuelve a la tierra de potencia correspondiente.

**Fuente 2:** sus tres canales mantienen el suministro de 12 V independiente. El canal 1 va al DRV8825 de la base, el canal 2 al DRV8825 del codo y el canal 3 al DRV8825 del Pitch. Cada conexión debe llevar VMOT/VM y GND al driver del NEMA 17 correspondiente, además de STEP, DIR y habilitación desde el controlador. No conectar las tres fuentes de 12 V o sus canales en paralelo salvo que estén diseñadas y habilitadas para esa operación.

Las señales del controlador deben referenciarse correctamente a GND; no confundir GND de control con GND de potencia y no unir aisladamente masas sin definir el punto común del sistema. Ajustar el límite de corriente de cada DRV8825 al NEMA 17 correspondiente, verificar polaridad, cableado, conmutación y regulación bajo carga. Preparar aislamiento y protección física para el cableado de potencia y mantener el paro de emergencia interrumpiendo la energía de los actuadores.

## Cinemática y generación de movimiento

- **Cinemática:** el reporte plantea modelar cinemática directa e inversa mediante parámetros de Denavit–Hartenberg (D-H) para convertir posiciones cartesianas del efector en coordenadas articulares.
- **Trayectorias:** propone perfiles trapezoidales de velocidad con rampas de aceleración y desaceleración para moderar picos inerciales sobre poleas impresas.
- **Límites:** el firmware debe saturar los ángulos articulares (`soft-limits`) y detener el movimiento ante una orden de paro.
- **Implementación pendiente de especificar:** no se incluyen en el reporte la tabla D-H completa, ecuaciones de cinemática, pines, límites angulares, velocidades, aceleraciones ni código de control; no se inventan en esta documentación.

Una secuencia funcional de operación debe inicializar el controlador y los drivers, comprobar la referencia de posición, aceptar una consigna limitada, generar el perfil de movimiento, accionar las articulaciones y detenerse ante límites o condición de falla. La selección de sensores y método de *homing* requiere definirse en la implementación.

## Seguridad: limitación importante del reporte

El reporte especifica que el prototipo **no cuenta con topes mecánicos rígidos ni interruptor físico de emergencia** y que se apoya en límites por software y un comando de detención desde la interfaz. Por tanto, esa descripción no constituye un sistema de seguridad completo: un error de firmware, pérdida de comunicación, fallo del controlador o pérdida de pasos puede impedir que el software detenga el movimiento.

**No operar el brazo con carga ni habilitar actuadores de alta potencia hasta instalar y comprobar un paro de emergencia físico que interrumpa la energía de los actuadores.** Los límites por software son una protección complementaria, no un sustituto del paro físico. Añadir también cubiertas para bandas, poleas y puntos de pellizco; comprobar límites con velocidad y corriente reducidas, sin carga y con una zona de exclusión.

La fuerza teórica del husillo T8 calculada en el reporte no aplica al tornillo impreso que acciona las tres garras. Mantener manos fuera de las garras, restringir fuerza y velocidad durante pruebas y medir la fuerza de cierre del mecanismo final antes de utilizarlo.

## Datos por confirmar antes de una puesta en marcha

- La configuración confirmada usa tres NEMA 17 (base, codo y Pitch), un NEMA 34 (hombro), un RDS5180 en Yaw, un DS3240 en Roll y un DS3218 en el gripper.
- Verificar el controlador maestro, los pines, los drivers, el cableado y el ajuste de corriente de cada motor.
- Confirmar que la fuente de 12 V a 24 V mantenga 24 V bajo carga para el NEMA 34.
- Verificar que el step-down del canal 1 entregue 5 V, 3 A al RDS5180 de Yaw.
- Verificar que el step-down del canal 2 entregue 5 V, 3 A a la carga conjunta del DS3240 de Roll y el DS3218 del gripper.
- Definir límites articulares, método de homing, perfiles de velocidad y respuesta ante pérdida de comunicación.
- Incorporar y probar el paro de emergencia físico y las cubiertas mecánicas.
- Validar que bandas, poleas, ejes, soportes impresos y gripper soporten las cargas reales.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Verificación estructural y gripper](dum-e-verificacion-estructural.md)
- [Materiales, fabricación y BOM](dum-e-materiales-seguridad.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Etapa de control](dum-e-etapa-control.md)
- [Etapa de potencia](dum-e-etapa-potencia.md)
- [Código del control web](dum-e-codigo-control-web.md)
- [Inicio de D.U.M-E](index.md)
