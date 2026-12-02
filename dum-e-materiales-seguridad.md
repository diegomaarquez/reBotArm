---
layout: default
title: Materiales, fabricación y BOM
parent: D.U.M-E
nav_order: 4
---

# Materiales, fabricación y BOM

<div class="site-page-intro">
	<p class="site-eyebrow">PROYECTO FINAL · MANUFACTURA ADITIVA</p>
	<p class="site-page-lead">Materiales y componentes del prototipo final, diferenciados de las especificaciones preliminares y parámetros de fabricación del reporte técnico.</p>
</div>

## Materiales del prototipo y del diseño reportado

| Elemento | Especificación reportada | Función |
|---|---|---|
| Piezas impresas | PLA: eslabones, bloques de muñeca, horquilla, torres, poleas, carcasas y moldes | Estructura y transmisiones. El reporte destaca su rigidez y baja contracción; sus propiedades impresas dependen de orientación y proceso. |
| Ejes principales | Acero inoxidable AISI 304 calibrado, Ø8,0 mm, según reporte | Pivotes y ejes de transmisión principales. |
| Ejes del gripper | Tres ejes de acero 6065, cortados y torneados; Ø8 mm | Ejes mecanizados del efector final. |
| Rodamientos | 608ZZ, 8 × 22 × 7 mm | Soporte de giro; los ejes no deben rozar directamente contra el PLA. |
| Base giratoria | Placas de acrílico cortadas por láser, 6–8 mm, con base giratoria o rodamiento de mesa (tipo Lazy Susan) | Giro de la torreta y apoyo de las torres. |
| Bandas y poleas | Perfil síncrono GT2/T2.5; poleas de 20T, 24T, 50T, 54T, 60T y 120T | Transmisión entre motores y articulaciones. |
| Gripper | Tornillo impreso en 3D con elemento dentado en la entrada; acciona tres garras | Un servo DS3218 de clase 20 kgf·cm gira el tornillo para abrir y cerrar las garras. |

El principio mecánico indicado para los pivotes principales es **“ejes fijos, rodamientos rodando”**: el eje trabaja como soporte estático o solidario a un bloque, mientras que el movimiento ocurre en las pistas del rodamiento. Los tres ejes del gripper son de acero 6065, Ø8 mm, cortados y torneados para el prototipo. La resistencia real del PLA debe verificarse considerando lote, orientación, adhesión entre capas, temperatura y envejecimiento.

## Parámetros de impresión y tolerancias CAD

| Característica | Valor reportado |
|---|---|
| Boquilla | 0,4 mm |
| Perímetros | 6–8 líneas continuas para eslabones y soportes. |
| Relleno estructural | 40–50 %, Gyroid o cúbico, para eslabones y torres. |
| Relleno de piezas funcionales | 100 % concéntrico en poleas, bloque Pitch y base del gripper; 60 % Gyroid en la horquilla Yaw. |
| Orientación | Acostar eslabones, horquilla Yaw y bloque Pitch sobre su cara plana mayor para orientar el esfuerzo paralelo a las líneas de extrusión. |
| Barrenos para eje Ø8 mm | Ø8,30–8,50 mm, ajuste deslizante indicado. |
| Alojamiento 608ZZ | Ø22,15 mm × 7,20 mm de profundidad, ajuste a presión indicado. |
| Ranuras de tensado | Colisas de 5–10 mm en soportes de motor. |
| Moldes para silicona | Altura de capa de 0,16 mm para acabado liso. |

Los valores de ajuste son puntos de partida documentados, no tolerancias universales: deben calibrarse en la impresora, material y orientación reales, y probarse en una muestra antes de fabricar todas las piezas.

## Lista de materiales y tiempos estimados

Los tiempos son estimaciones del reporte y dependen de la impresora, el laminador, la altura de capa y los soportes.

| Componente / archivo CAD | Material o especificación | Cantidad | Tiempo estimado |
|---|---|---:|---:|
| `Eslabon_1_Brazo.ipt` (264,08 mm) | PLA, 6–8 paredes, 50 % Gyroid | 1 | 7 h 30 min–9 h 30 min |
| `Eslabon_2_Antebrazo.ipt` (242,60 mm) | PLA, 6–8 paredes, 50 % Gyroid | 1 | 7–9 h |
| `Muneca_Joint4_Pitch.ipt` con polea 50T | PLA, 100 % concéntrico | 1 | 2 h 30 min–3 h 30 min |
| `Muneca_Joint5_Yaw.ipt` (horquilla C) | PLA, 8 paredes, 60 % Gyroid | 1 | 3–4 h |
| `Base_Gripper_Roll.ipt` y dos garras | PLA, 100 % en espigas, según CAD del reporte | 1 conjunto original | 3 h 30 min–5 h |
| Tornillo impreso y conjunto de tres garras | Mecanismo impreso en 3D del prototipo final | 1 conjunto | Tiempo de impresión no especificado |
| `Molde_Calcetin.ipt` (tapas A y B) | PLA, capa de 0,16 mm | 1 par | 5–7 h |
| Poleas síncronas 20T, 24T, 50T, 54T, 60T y 120T | PLA, 100 % concéntrico, perfil GT2/T2.5 | 1 kit | ≈45 min c/u; ≈3 h para 120T |
| Ejes principales | Barra calibrada AISI 304, Ø8 mm | 5 según reporte | Comercial |
| Ejes del gripper | Acero 6065 cortado y torneado, Ø8 mm | 3 | Mecanizados para el prototipo |
| Rodamientos y base giratoria | Rodamientos 608ZZ y base giratoria/rodamiento de mesa | 12 + 1 según reporte | Comercial |
| Bandas | Correas GT2/T2.5 | 1 kit | Comercial |
| Fuente conmutada de motores | 12 V, 50 A, 3 canales | 2 | Comercial |
| Conversores para servomotores | Step-down 12 V → 5 V, 3 A | 2 | Comercial |
| Conversor del hombro | Step-up 12 V → 24 V | 1 | Comercial |
| Drivers de NEMA 17 | DRV8825; uno por motor | 3 | Comercial |
| PCB de control | Terminales de conexión y distribución de señales para el DualMCU | 1 | Fabricada para el proyecto |
| Tornillería y fijaciones | Elementos métricos comerciales; medidas y cantidades no detalladas | No especificada | Comercial |

## Actuadores de la configuración final

La configuración final indicada para los motores paso a paso es:

| Articulación | Motor instalado |
|---|---|
| Joint 1 — Base | NEMA 17 |
| Joint 2 — Hombro | NEMA 34 |
| Joint 3 — Codo | NEMA 17 |
| Joint 4 — Pitch | NEMA 17 |

Esto aclara el conteo de la BOM preliminar, que indicaba cuatro NEMA 17. Los servos instalados son RDS5180 (80 kgf·cm) para Yaw, DS3240 (40 kgf·cm) para Roll y DS3218 (20 kgf·cm) para accionar el tornillo impreso del gripper. El MG996R y el husillo T8 corresponden a la propuesta original del reporte, no a esta configuración final.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Presentación](dum-e-presentacion.md)
- [Inicio de D.U.M-E](index.md)
