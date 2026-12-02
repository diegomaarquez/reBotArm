---
layout: default
title: Control y seguridad
parent: D.U.M-E
nav_order: 6
---

# Control electrónico y seguridad

<div class="site-page-intro">
	<p class="site-eyebrow">ELECTRÓNICA · CINEMÁTICA · PROTOCOLO OPERATIVO</p>
	<p class="site-page-lead">Arquitectura de alimentación y control descrita en el reporte, junto con los límites de seguridad que deben resolverse antes de operar el brazo.</p>
</div>

## Alimentación y etapa de potencia

El reporte propone la siguiente arquitectura; no fija todos los modelos ni parámetros finales de componentes:

| Subsistema | Especificación reportada |
|---|---|
| Motores paso a paso | Drivers independientes, con ejemplos DM542/DM860 para NEMA 34 y TB6600/TMC2209 para NEMA 17. |
| Fuente de motores | Fuente conmutada de 24–36 V DC; ajustar el límite de corriente por fase al motor y driver seleccionados. |
| Servomotores | RDS5180 (80 kgf·cm) en Yaw, DS3218 (40 kgf·cm) en Roll y DS3218 (20 kgf·cm) para el gripper; verificar tensión y corriente de alimentación en las fichas de cada versión. |
| Controlador maestro | ESP32 o Arduino Mega; el reporte presenta ambas opciones, no una selección final. |
| Referencia eléctrica | GND común entre controlador y alimentación de servos, según el esquema propuesto. |

Los modelos de driver indicados son alternativas, no una lista de componentes ya seleccionados. Antes de conectar, verificar corrientes nominales y máximas, disipación, cableado, regulación de tensión y capacidad de la fuente con el número real de actuadores.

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

- La configuración confirmada usa tres NEMA 17 (base, codo y Pitch), un NEMA 34 (hombro), un RDS5180 en Yaw y dos DS3218 en Roll y gripper; confirmar tensión, corriente y montaje según las fichas técnicas.
- Confirmar controlador, drivers, tensiones, corrientes, cableado y fuente para cada motor.
- Definir límites articulares, método de homing, perfiles de velocidad y respuesta ante pérdida de comunicación.
- Incorporar y probar el paro de emergencia físico y las cubiertas mecánicas.
- Validar que bandas, poleas, ejes, soportes impresos y gripper soporten las cargas reales.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Verificación estructural y gripper](dum-e-verificacion-estructural.md)
- [Materiales, fabricación y BOM](dum-e-materiales-seguridad.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [PCB de potencia](dum-e-pcb-potencia.md)
- [Inicio de D.U.M-E](index.md)
