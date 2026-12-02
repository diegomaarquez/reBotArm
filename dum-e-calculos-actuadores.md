---
layout: default
title: Cálculos y actuadores
parent: D.U.M-E
nav_order: 2
---

# Cálculos de torque y actuadores

<div class="site-page-intro">
	<p class="site-eyebrow">DIMENSIONAMIENTO · CARGA NOMINAL DE 1,5 kg</p>
	<p class="site-page-lead">Reproducción de los cálculos estáticos y relaciones de transmisión del reporte técnico. Son estimaciones de diseño; no equivalen a mediciones del brazo.</p>
</div>

## Condición de análisis y ecuación

El caso estático analizado es el brazo completamente extendido en el plano horizontal (`θ = 90°`), sosteniendo la carga nominal de diseño de 1,5 kg. El factor de seguridad aplicado en el reporte es `FS = 3`.

```text
F_carga = m_carga · g
        = 1,5 kg · 9,81 m/s²
        = 14,715 N ≈ 14,72 N

τ_total = (F_carga · d_total + Σ(m_i · g · d_cm,i)) · FS
```

`d_total` es el brazo de palanca de la carga útil; `m_i` y `d_cm,i` representan la masa y el brazo de palanca de cada componente móvil. Los datos de masa y centro de gravedad son aproximaciones consignadas en el reporte.

## Torques articulares reportados

### Joint 2 — Hombro

La reubicación de motores reduce la masa suspendida estimada de 4,5 kg a aproximadamente 1,2 kg. Para el análisis se usa `F_propia = 11,77 N` y `d_cm = 0,35 m`.

```text
τ_carga = 14,72 N · 0,77 m = 11,33 N·m
τ_propio = 11,77 N · 0,35 m = 4,12 N·m
τ_nominal = 11,33 + 4,12 = 15,45 N·m
τ_J2 = τ_nominal · FS = 15,45 · 3 = 46,35 N·m ≈ 46,4 N·m
```

### Joint 3 — Codo

```text
d_3 = 0,243 m + 0,262 m = 0,505 m
τ_nominal = (14,72 N · 0,505 m) + 1,20 N·m = 8,63 N·m
τ_J3 = 8,63 · 3 = 25,89 N·m ≈ 26,0 N·m
```

El término de `1,20 N·m` representa el peso propio del antebrazo y servos, según el reporte.

### Joints 4 y 5 — Muñeca Pitch y Yaw

```text
d_4 ≈ 0,160 m
τ_nominal = (14,72 N · 0,160 m) + 0,40 N·m = 2,76 N·m
τ_J4,J5 = 2,76 · 3 = 8,28 N·m ≈ 8,3 N·m
```

### Joint 6 — Roll

Para una excentricidad lateral de agarre `e_cg = 0,05 m`:

```text
τ_nominal = 14,72 N · 0,05 m = 0,736 N·m ≈ 0,74 N·m
τ_J6 = 0,736 · 3 = 2,208 N·m ≈ 2,2 N·m
```

### Joint 1 — Base Yaw

El reporte supone que la carga vertical la soporta el rodamiento axial y estima el par de giro por aceleración:

```text
τ_J1 = I · α ≈ 9–12 N·m
```

No se proporcionan los valores de momento de inercia `I` ni aceleración angular `α` usados para obtener ese intervalo, por lo que no es posible reproducirlo de forma independiente.

## Transmisiones y torque de salida

Para una etapa síncrona ideal:

```text
i_total = i_planetario · (Z_conducida / Z_motriz)
D_primitivo = (Z · p) / π
```

`Z` es el número de dientes y `p` el paso de la banda. Las relaciones y torques de salida siguientes son valores reportados; las pérdidas por eficiencia, tensado, elasticidad, aceleración y temperatura requieren validación.

| Articulación | Actuador instalado | Transmisión | Relación total | Torque nominal/reportado | Torque de diseño reportado |
|---|---|---|---:|---:|---:|
| Joint 1 — Base | NEMA 17 instalado + planetaria 10:1 | 20T → 60T (3:1) | 30:1 | ≈12,0 N·m | ≈9–12 N·m |
| Joint 2 — Hombro | NEMA 34 de alto torque | 24T → 120T (5:1) | 5:1 | ≈20,7–46,4 N·m | ≈46,35 N·m |
| Joint 3 — Codo | NEMA 17 instalado + planetaria 10:1 | 20T → 50T y 20T → 54T | 67,5:1 | ≈23–26 N·m | ≈25,89 N·m |
| Joint 4 — Pitch | NEMA 17 instalado + planetaria 10:1 | 20T → 50T o 90T | 25:1–45:1 | ≈10–16,2 N·m | ≈8,3 N·m |
| Joint 5 — Yaw | [RDS5180, clase 80 kgf·cm](https://uelectronics.com/wp-content/uploads/2025/12/RDS5180-80Kg-Datasheet.pdf) | Acople directo | 1:1 | ≈7,85 N·m (conversión nominal) | ≈8,3 N·m en el reporte |
| Joint 6 — Roll | DS3240, clase 40 kgf·cm | Acople directo y rodamiento frontal | 1:1 | ≈3,92 N·m (conversión nominal) | ≈2,2 N·m en el reporte |
| Gripper | [DS3218, clase 20 kgf·cm](https://uelectronics.com/wp-content/uploads/2025/12/Datasheet-DS3218-20Kg.pdf) | Tornillo impreso con elemento dentado; mueve tres garras | No documentada | Servo: ≈1,96 N·m nominal; fuerza de agarre no calculada | Requiere medición |

La configuración final confirmada usa tres NEMA 17 para Base, Codo y Pitch, un NEMA 34 para Hombro y los servos listados para Yaw, Roll y el gripper. La BOM del reporte indicaba cuatro NEMA 17; se toma la configuración final del prototipo por encima de ese conteo preliminar. El husillo T8 del reporte se sustituyó por el tornillo impreso del gripper.

La estimación de torque del hombro cubre el requisito solo en el extremo superior del rango reportado. El codo también se aproxima al requisito únicamente en la parte alta de su intervalo. Para Joint 5, la conversión de `80 kgf·cm × 0,09807 ≈ 7,85 N·m` no coincide exactamente con el extremo de 8,3 N·m que también consigna la tabla del reporte. Verificar las condiciones de operación en las fichas técnicas. Además, el torque máximo de un servo no debe tratarse como torque continuo sin una curva del fabricante y una validación térmica. El torque nominal del servo del gripper no determina directamente la fuerza de agarre: faltan el paso y la geometría del tornillo impreso, las pérdidas y la geometría de las garras.

## Observaciones de dimensionamiento

- Los torques de hombro, codo y muñeca aplican `FS = 3` a un análisis estático. No incluyen de forma explícita pérdidas reales, aceleración, frenado, flexibilidad, desgaste ni impactos.
- Los rangos de torque de los motores paso a paso dependen de velocidad, tensión, corriente, driver, refrigeración y transmisión; verificar la curva torque-velocidad del conjunto final.
- El torque requerido para Joint 1 no tiene un cálculo reproducible en el reporte porque faltan `I` y `α`.
- La tabla combina valores nominales de carga, máximos de actuador y reducciones ideales. No se debe concluir que la carga útil está certificada únicamente por comparar esas cifras.
- Las transmisiones de Base, Codo y Pitch corresponden a los tres NEMA 17 instalados; el NEMA 34 se usa en el Hombro.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Verificación estructural y gripper](dum-e-verificacion-estructural.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Inicio de D.U.M-E](index.md)
