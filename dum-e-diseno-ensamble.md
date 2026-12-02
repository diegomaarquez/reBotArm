---
layout: default
title: Diseño CAD y ensamble
parent: D.U.M-E
nav_order: 5
---

# Diseño CAD y ensamble mecánico

<div class="site-page-intro">
	<p class="site-eyebrow">AUTODESK INVENTOR · DISEÑO PARAMÉTRICO TOP-DOWN</p>
	<p class="site-page-lead">Metodología de modelado, integración de poleas y secuencia de ensamble descritas en el reporte técnico.</p>
</div>

## Metodología CAD

1. **Esqueleto cinemático maestro:** crear `Esqueleto_Cinematico.ipt` con un boceto 2D maestro en el plano XY, tomando el eje del hombro como origen `(0,0)`. Definir las distancias entre centros de 264,08 mm y 242,60 mm y los diámetros primitivos para trazar bandas tangentes sin interferencia.
2. **Bibliotecas normalizadas:** añadir el perfil métrico GT2, paso de 2,0 mm y ancho de 6,0 mm, a las tablas XML del Design Accelerator (`Belts\GT2_6.xml`, `Pulleys\GT2_6.xml`, `SBelts.xml` y `SBeltsMap.xml`) para generar las geometrías de bandas y poleas.
3. **Integración para impresión:** fusionar mediante `Combine` las poleas conducidas con los componentes correspondientes: polea 54T integrada al eslabón 2 y polea 50T al bloque Pitch. El reporte busca eliminar uniones intermedias y juego mecánico (`backlash`).

La longitud exacta de cada banda depende de la geometría CAD y sus diámetros primitivos. No se proporcionan en el reporte cotas completas de todas las poleas, tolerancias de perfil ni longitudes finales de bandas.

## Secuencia de ensamble reportada

### 1. Base giratoria — Joint 1

Fijar el NEMA 17 con reductor 10:1 a la placa inferior de acrílico; acoplar la base giratoria o rodamiento de mesa y la placa superior móvil, donde se montan las torres de soporte impresas en PLA.

### 2. Hombro y puente concéntrico — Joint 2

Insertar un eje inoxidable de Ø8 mm a través de las torres. Montar en el mismo eje dos conjuntos independientes, con rodamientos 608ZZ y espaciadores de 1,5 mm:

- **Conjunto A:** eslabón 1 solidario a la polea conducida de 120T, accionada por el NEMA 34 mediante polea de 24T.
- **Conjunto B:** paquete doble independiente de poleas 50T + 20T. Recibe el movimiento del motor del codo en la base y lo redirige hacia el antebrazo; el reporte indica que así se mantiene constante la tensión de banda al elevar el hombro.

### 3. Codo — Joint 3

Montar el eje inoxidable de Ø8 mm en el extremo superior del eslabón 1 de 264,08 mm. Alojar el rodamiento 608ZZ en la cabeza dentada de 54T del eslabón 2.

### 4. Muñeca — Joints 4, 5 y 6

1. Instalar el NEMA 17 sobre el antebrazo para mover el bloque Joint 4 Pitch mediante banda y eje Ø8 mm con rodamientos 608ZZ.
2. Montar la horquilla Joint 5 Yaw con eje vertical Ø8 mm y dos rodamientos 608ZZ en tándem dentro del bloque Pitch; accionar con el servo RDS5180 de clase 80 kgf·cm.
3. Fijar el DS3218 de clase 40 kgf·cm al frente de la horquilla para el giro Roll. Apoyar la espiga frontal de la base del gripper en un rodamiento 608ZZ para reducir la carga radial sobre el eje del servo.

### 5. Efector final — Gripper

El prototipo utiliza tres garras accionadas por un tornillo impreso en 3D, con un elemento dentado en la entrada. Un servo DS3218 de clase 20 kgf·cm hace girar el tornillo para abrir y cerrar las garras; es distinto del husillo T8 con tuerca de latón propuesto en el reporte. Los tres ejes de las garras son de acero 6065, Ø8 mm, cortados y torneados. La fuerza calculada para el husillo T8 no aplica a este mecanismo.

## Comprobaciones antes de cerrar el ensamble

- Confirmar que cada eje y rodamiento esté alineado y que ninguna pieza impresa roce directamente contra un eje en rotación.
- Verificar tensión y alineación de bandas en todo el recorrido del hombro, codo y muñeca.
- Revisar el movimiento sin carga para detectar interferencias, juego, atascos o aflojamiento de fijaciones.
- Confirmar en CAD y en el prototipo que los cables no se tensen ni se pellizquen durante la articulación.
- La secuencia documenta el diseño reportado; no reemplaza instrucciones de montaje con cotas, pares de apriete ni planos de fabricación completos.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Materiales, fabricación y BOM](dum-e-materiales-seguridad.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Inicio de D.U.M-E](index.md)
