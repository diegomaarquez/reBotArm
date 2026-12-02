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
| Fuente 1 — 12 V, 50 A, 3 canales | Dos canales alimentan un step-down cada uno para obtener 5 V, 3 A y alimentar los servomotores. El tercer canal alimenta un step-up de 12 V a 24 V para el NEMA 34. |
| Fuente 2 — 12 V, 50 A, 3 canales | Cada canal se conecta directamente a un DRV8825 que alimenta uno de los tres NEMA 17: base, codo o Pitch. |
| Servomotores | RDS5180 (80 kgf·cm) en Yaw, DS3218 (40 kgf·cm) en Roll y DS3218 (20 kgf·cm) para el gripper. |
| Controlador maestro | Por confirmar contra la implementación instalada. |
| Referencia eléctrica | Mantener las tierras comunes y separaciones adecuadas entre control, servos y potencia según el diseño real. |

La fuente de 12 V puede alimentar los controladores DRV8825 de los NEMA 17 directamente. El NEMA 34 usa la salida elevada a 24 V desde el tercer canal de la primera fuente. Las dos fuentes tienen tres canales de distribución; no conectar canales o fuentes en paralelo salvo que estén diseñadas para hacerlo. Ajustar el límite de corriente de cada driver al motor correspondiente y verificar polaridad, cableado y regulación bajo carga.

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

- La configuración confirmada usa tres NEMA 17 (base, codo y Pitch), un NEMA 34 (hombro), un RDS5180 en Yaw y dos DS3218 en Roll y gripper.
- Verificar el controlador maestro, los pines, los drivers, el cableado y el ajuste de corriente de cada motor.
- Confirmar que la fuente de 12 V a 24 V mantenga 24 V bajo carga para el NEMA 34.
- Comprobar que los dos step-downs entreguen 5 V, 3 A por canal y que cada servomotor no exceda su alimentación nominal.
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
