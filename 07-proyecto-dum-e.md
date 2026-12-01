---
layout: default
title: Concepto y arquitectura
parent: D.U.M-E
nav_order: 1
---

# Concepto y arquitectura

<div class="site-page-intro">
	<p class="site-eyebrow">PROYECTO FINAL · INTEGRACIÓN MECATRÓNICA</p>
	<p class="site-page-lead">Diseño de un brazo robótico articulado de 6 grados de libertad con actuadores reubicados y transmisión por poleas síncronas.</p>
</div>

## ¿Qué es D.U.M-E?

**D.U.M-E** significa *Dispositivo Universal de Manipulación Experimental*. La propuesta desarrolla un brazo robótico antropomórfico de seis grados de libertad para tareas de manipulación y *pick and place*.

El rediseño responde a una limitación de la actuación directa: montar motores pesados en los eslabones aumenta la inercia y el torque que debe soportar el hombro. La propuesta traslada los actuadores principales hacia la base y transmite el movimiento a las articulaciones mediante poleas y correas síncronas. Así se busca reducir la masa móvil y aprovechar los motores y reductores disponibles.

## Arquitectura del sistema

- **Estructura:** base y eslabones articulados; el alcance horizontal planteado es de aproximadamente 0,77 m.
- **Actuación:** motores paso a paso NEMA 34 para la base y el hombro, y motores NEMA 17 con reductores planetarios para otras articulaciones.
- **Transmisión:** reductores existentes de 10:1 combinados con etapas por correas síncronas. Las relaciones adicionales descritas varían según la articulación.
- **Control:** consignas Step/Dir, trayectorias coordinadas, homing y límites de movimiento gestionados por software.
- **Carga útil:** la presentación plantea 1,5 kg como carga nominal de operación y hasta 5 kg como capacidad estructural por evaluar; no son capacidades experimentales certificadas.

## Parámetros de diseño

Las cifras siguientes son las estimaciones y objetivos consignados en la presentación. Deben confirmarse mediante cálculos, selección final de componentes y ensayos del prototipo.

| Parámetro | Valor planteado |
|---|---:|
| Grados de libertad | 6 |
| Factor de seguridad de diseño | 3 |
| Carga nominal prevista | 1,5 kg |
| Capacidad estructural objetivo | Hasta 5 kg |
| Alcance horizontal aproximado | 0,77 m |
| Eslabón hombro-codo | 264 mm |
| Eslabón codo-muñeca | 242 mm |
| Masa móvil estimada | Aproximadamente 1,2 kg |

La presentación compara una configuración de motores colgados con otra de motores en la base y bandas. En esa comparación, el torque estimado del hombro pasa de 59,5 N·m a 46,4 N·m con FS=3. Son valores de diseño reportados, no resultados de una prueba física.

## Navegación del proyecto

- [Materiales y seguridad](dum-e-materiales-seguridad.md)
- [Presentación](dum-e-presentacion.md)
- [Inicio de D.U.M-E](index.md)
