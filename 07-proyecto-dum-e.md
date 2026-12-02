---
layout: default
title: Concepto y arquitectura
parent: D.U.M-E
nav_order: 1
---

# Concepto y arquitectura

<div class="site-page-intro">
	<p class="site-eyebrow">PROYECTO FINAL · INTEGRACIÓN MECATRÓNICA</p>
	<p class="site-page-lead">Rediseño de un manipulador antropomórfico en serie de seis grados de libertad, con transmisión por bandas, piezas impresas en PLA y elementos comerciales.</p>
</div>

## ¿Qué es D.U.M-E?

**D.U.M-E** significa *Dispositivo Universal de Manipulación Experimental*. El reporte lo identifica como un reBot-DevArm (B601) rediseñado para tareas de manipulación y *pick and place*. La cadena cinemática tiene seis articulaciones rotacionales y termina en una pinza impresa en 3D; en el prototipo se reemplazó el husillo propuesto inicialmente en el reporte.

La referencia comercial indicada en el reporte tiene una carga nominal de 1,5 kg, masa propia de 4,5 kg y alcance horizontal aproximado de 768 mm. El rediseño busca reducir la masa suspendida: los actuadores principales se reubican hacia la base o la raíz del antebrazo y accionan las articulaciones mediante poleas y bandas síncronas. El reporte estima que la masa móvil de los eslabones se reduce a aproximadamente 1,2 kg; esta cifra requiere confirmarse con el ensamble terminado.

## Cadena cinemática

| Articulación | Movimiento y disposición descritos |
|---|---|
| Joint 1 — Base / Yaw | Giro horizontal de la torreta sobre una base giratoria o rodamiento de mesa (tipo Lazy Susan). |
| Joint 2 — Hombro / Pitch | Elevación del eslabón principal (L1), accionada por una reducción desde la base. |
| Joint 3 — Codo / Pitch | Giro del antebrazo (L2) con transmisión síncrona de doble etapa concéntrica a través del eje del hombro. |
| Joint 4 — Muñeca / Pitch | Cabeceo del bloque terminal, accionado por banda desde la raíz del antebrazo. |
| Joint 5 — Muñeca / Yaw | Giro transversal del efector mediante un servomotor RDS5180 de clase 80 kgf·cm montado en horquilla. |
| Joint 6 — Efector / Roll | Giro axial de la herramienta mediante un DS3240 de clase 40 kgf·cm y apoyo en rodamiento frontal. |
| Gripper | Tres garras accionadas por un tornillo impreso en 3D, con un elemento dentado en la entrada. Un DS3218 de clase 20 kgf·cm gira el tornillo, que convierte el giro del servo en movimiento de las garras. |

## Actuadores instalados

La configuración final indicada para los motores paso a paso es de **tres NEMA 17**: base (Joint 1), codo (Joint 3) y muñeca Pitch (Joint 4); y **un NEMA 34** para el hombro (Joint 2). Esta configuración sustituye el conteo preliminar de cuatro NEMA 17 incluido en la BOM del reporte. La muñeca usa un RDS5180 de 80 kgf·cm para Yaw y un DS3240 de 40 kgf·cm para Roll; el gripper usa un DS3218 de 20 kgf·cm.

## Dimensiones nominales

| Segmento | Símbolo | Longitud nominal | Descripción |
|---|---:|---:|---|
| Brazo principal | L1 | 264,08 mm | Viga de PLA; cabeza inferior de Ø50 mm y superior de Ø40 mm. |
| Antebrazo | L2 | 242,60 mm | Soporta la polea de codo de 54 dientes, la cuna del motor Pitch y la horquilla frontal. |
| Muñeca y gripper | L3 + L4 | 261,70 mm | Bloques de Pitch/Yaw, servo Roll y mecanismo de pinza. |
| Alcance horizontal total | Ltotal | 768,38 mm (≈0,77 m) | Distancia desde el eje del hombro hasta la punta de agarre. |

El alcance nominal se obtiene sumando los segmentos reportados: `Ltotal = L1 + L2 + (L3 + L4) = 264,08 + 242,60 + 261,70 = 768,38 mm`. Es una dimensión geométrica reportada; el alcance útil depende de límites articulares, interferencias y herramienta instalada.

## Criterios de rediseño

1. **Reubicar masa inerte:** mover actuadores pesados hacia la base o la raíz del antebrazo para reducir inercia y momento gravitacional sobre los eslabones.
2. **Usar transmisiones síncronas:** combinar poleas dentadas, bandas y ejes concéntricos manteniendo la geometría de transmisión durante la articulación del hombro.
3. **Fabricar con impresión 3D y componentes comerciales:** imprimir estructura y poleas en PLA e integrar ejes inoxidables, rodamientos y tornillería.
4. **Controlar carrera por firmware:** el reporte plantea no usar topes rígidos para evitar impactos que puedan fracturar piezas impresas; por eso depende de límites por software, que no sustituyen un paro físico de emergencia.

## Alcance de los datos

Las páginas de [cálculos y actuadores](dum-e-calculos-actuadores.md), [verificación estructural y gripper](dum-e-verificacion-estructural.md), [manufactura y BOM](dum-e-materiales-seguridad.md), [diseño y ensamble](dum-e-diseno-ensamble.md) y [control y seguridad](dum-e-control-seguridad.md) desarrollan las cifras y procedimientos del reporte. Los cálculos de fuerza del husillo describen únicamente la propuesta original y no aplican a la pinza impresa instalada. Salvo que se identifiquen explícitamente como pruebas, los demás valores se presentan como cálculos o especificaciones documentadas, no como prestaciones medidas o certificadas.

## Navegación del proyecto

- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Verificación estructural y gripper](dum-e-verificacion-estructural.md)
- [Materiales, fabricación y BOM](dum-e-materiales-seguridad.md)
- [Diseño CAD y ensamble](dum-e-diseno-ensamble.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Etapa de control](dum-e-etapa-control.md)
- [Etapa de potencia](dum-e-etapa-potencia.md)
- [Presentación](dum-e-presentacion.md)
- [Inicio de D.U.M-E](index.md)
