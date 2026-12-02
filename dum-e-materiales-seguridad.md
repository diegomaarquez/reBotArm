---
layout: default
title: Materiales, fabricación y BOM
parent: D.U.M-E
nav_order: 4
---

# Materiales, fabricación y BOM

<div class="site-page-intro">
	<p class="site-eyebrow">PROYECTO FINAL · MANUFACTURA ADITIVA</p>
	<p class="site-page-lead">Materiales, parámetros de impresión, tolerancias y lista de componentes consignados en el reporte técnico.</p>
</div>

## Materiales especificados

| Elemento | Especificación reportada | Función |
|---|---|---|
| Piezas impresas | PLA: eslabones, bloques de muñeca, horquilla, torres, poleas, carcasas y moldes | Estructura y transmisiones. El reporte destaca su rigidez y baja contracción; sus propiedades impresas dependen de orientación y proceso. |
| Ejes | Acero inoxidable AISI 304 calibrado, Ø8,0 mm | Pivotes y ejes de transmisión. |
| Rodamientos | 608ZZ, 8 × 22 × 7 mm | Soporte de giro; los ejes no deben rozar directamente contra el PLA. |
| Base | Placas de acrílico cortadas por láser, 6–8 mm, y rodamiento tipo Lazy Susan | Sándwich de base giratoria y apoyo de torres. |
| Bandas y poleas | Perfil síncrono GT2/T2.5; poleas de 20T, 24T, 50T, 54T, 60T y 120T | Transmisión entre motores y articulaciones. |
| Gripper | Husillo trapezoidal T8 de paso 2 mm; silicona Ecoflex moldeada | Cierre de pinza y recubrimiento elastomérico de las puntas. |

El principio mecánico indicado es **“ejes fijos, rodamientos rodando”**: el eje inoxidable trabaja como soporte estático o solidario a un bloque, mientras que el movimiento ocurre en las pistas del rodamiento. El reporte describe piezas impresas; la resistencia real del PLA debe verificarse considerando lote, orientación, adhesión entre capas, temperatura y envejecimiento.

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
| `Base_Gripper_Roll.ipt` y dos garras | PLA, 100 % en espigas | 1 conjunto | 3 h 30 min–5 h |
| `Molde_Calcetin.ipt` (tapas A y B) | PLA, capa de 0,16 mm | 1 par | 5–7 h |
| Poleas síncronas 20T, 24T, 50T, 54T, 60T y 120T | PLA, 100 % concéntrico, perfil GT2/T2.5 | 1 kit | ≈45 min c/u; ≈3 h para 120T |
| Ejes inoxidables | Barra calibrada AISI 304, Ø8 mm | 5 | Comercial |
| Rodamientos rígidos y tornamesa | 608ZZ y Lazy Susan | 12 + 1 | Comercial |
| Bandas y husillo | Correas GT2/T2.5 y husillo T8 | 1 kit | Comercial |
| Tornillería y fijaciones | Elementos métricos comerciales; medidas y cantidades no detalladas | No especificada | Comercial |

## Actuadores y discrepancia de inventario

La tabla de potencia del reporte enumera un NEMA 17 para Joint 1, un NEMA 34 para Joint 2, NEMA 17 para Joints 3 y 4, servos para Joints 5 y 6, y un MG996R para el gripper. Sin embargo, la BOM resume **1 NEMA 34 + 4 NEMA 17 + 3 servos = 8 actuadores**; la enumeración por función describe **1 NEMA 34 + 3 NEMA 17 + 3 servos = 7 actuadores**. Se conserva la discrepancia del documento: confirmar el actuador NEMA 17 adicional, su función, modelo y cantidad antes de cerrar compras o cableado.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Presentación](dum-e-presentacion.md)
- [Inicio de D.U.M-E](index.md)
