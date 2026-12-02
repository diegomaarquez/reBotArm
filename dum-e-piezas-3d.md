---
layout: default
title: Piezas STL impresas
parent: D.U.M-E
nav_order: 6
---

# Piezas STL impresas

<div class="site-page-intro">
	<p class="site-eyebrow">IMPRESIÓN 3D · STL · POLEAS · SOPORTES · GRIPPER</p>
	<p class="site-page-lead">Catálogo de piezas fabricadas en impresión 3D para las transmisiones, la muñeca, el giro Roll y el efector final del brazo.</p>
</div>

<nav class="site-section-navigation" aria-label="Secciones de las piezas STL">
	<a href="#base-hombro">Base y hombro</a>
	<a href="#codo">Codo y antebrazo</a>
	<a href="#muneca">Muñeca y gripper</a>
	<a href="#adaptadores">Hubs y repuestos</a>
</nav>

Los archivos corresponden al diseño fabricado y pueden requerir ajustes de tolerancia según la impresora, el material y el proceso de laminado. Las piezas dentadas deben revisarse junto con las bandas, rodamientos y ejes definidos en el ensamble antes de imprimir un lote completo.

## Base y transmisión del hombro
{: #base-hombro }

<div class="stl-catalog">
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA MOTRIZ · 20T · JOINT 1</span>
		<strong><code>polea_nmea17_base.stl</code></strong>
		<p>Polea motriz de 20 dientes montada directamente en la flecha del motor NEMA 17 de la base fija inferior.</p>
		<a href="{{ '/assets/3d/brazo/polea_nmea17_base.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA MOTRIZ · 24T · JOINT 2</span>
		<strong><code>polea_nema34_1.stl</code></strong>
		<p>Polea motriz principal de 24 dientes montada en la flecha del motor NEMA 34 de la torreta. Impulsa la transmisión del hombro.</p>
		<a href="{{ '/assets/3d/brazo/polea_nema34_1.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA CONDUCIDA · 120T · ESLABÓN 1</span>
		<strong><code>1er_eslabon_polea.stl</code></strong>
		<p>Polea conducida grande de 120 dientes atornillada cara a cara y solidaria al Eslabón 1 sobre el eje del hombro.</p>
		<a href="{{ '/assets/3d/brazo/1er_eslabon_polea.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA INTERMEDIA · HOMBRO / CODO</span>
		<strong><code>polea_nema34_etapa2.stl</code></strong>
		<p>Polea de segunda etapa o transmisión intermedia del tren de potencia principal del hombro y el codo.</p>
		<a href="{{ '/assets/3d/brazo/polea_nema34_etapa2.stl' | relative_url }}" download>Descargar STL</a>
	</article>
</div>

## Puente concéntrico y codo
{: #codo }

<div class="stl-catalog">
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEAS DOBLES · 50T + 20T</span>
		<strong><code>Polea_Intermedia_Codo.stl</code></strong>
		<p>Pieza de poleas dobles concéntricas que gira sobre el eje pasante M8 del hombro mediante rodamientos 608ZZ. Lleva el movimiento del codo desde la base.</p>
		<a href="{{ '/assets/3d/brazo/Polea_Intermedia_Codo.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">CONJUNTO INTERMEDIO · 608ZZ</span>
		<strong><code>polea_media.stl</code></strong>
		<p>Polea media complementaria del conjunto concéntrico del codo. Trabaja sobre su propio rodamiento y gira independientemente del Eslabón 1.</p>
		<a href="{{ '/assets/3d/brazo/polea_media.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA CONDUCIDA · 54T · JOINT 3</span>
		<strong><code>2do_slabon_polea.stl</code></strong>
		<p>Polea conducida de 54 dientes montada con rodamiento 608ZZ en el extremo superior del Eslabón 1 y solidaria al Eslabón 2 (antebrazo).</p>
		<a href="{{ '/assets/3d/brazo/2do_slabon_polea.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA MOTRIZ · 20T · JOINT 4</span>
		<strong><code>polea_nema17_antebrazo.stl</code></strong>
		<p>Polea motriz de 20 dientes montada en la flecha del motor NEMA 17 ubicado en la raíz trasera del antebrazo, cerca del codo.</p>
		<a href="{{ '/assets/3d/brazo/polea_nema17_antebrazo.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA CONDUCIDA · 50T · PITCH</span>
		<strong><code>pitch_polea.stl</code></strong>
		<p>Polea conducida de 50 dientes fusionada o atornillada al costado del bloque de cabeceo de la muñeca, Joint 4 / Pitch.</p>
		<a href="{{ '/assets/3d/brazo/pitch_polea.stl' | relative_url }}" download>Descargar STL</a>
	</article>
</div>

## Muñeca, Roll y gripper
{: #muneca }

<div class="stl-catalog">
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">HORQUILLA · JOINT 5 / YAW · RDS5180</span>
		<strong><code>puente.stl</code></strong>
		<p>Horquilla en C que abraza el bloque Pitch mediante perno vertical M8 y rodamientos 608ZZ. Sirve de soporte del servomotor RDS5180 de 80 kg.</p>
		<a href="{{ '/assets/3d/brazo/puente.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">CARCASA · JOINT 6 / ROLL · DS3240</span>
		<strong><code>base_servo_roll.stl</code></strong>
		<p>Carcasa o soporte en C que aloja el servomotor DS3240 de 40 kg encargado de la rotación axial del brazo.</p>
		<a href="{{ '/assets/3d/brazo/base_servo_roll.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">TAPA FRONTAL · 4 × M3 · 608ZZ</span>
		<strong><code>tapa_base_servo_roll.stl</code></strong>
		<p>Tapa frontal que se fija a la carcasa con cuatro tornillos M3 y aloja el rodamiento 608ZZ que soporta la carga radial de la pinza.</p>
		<a href="{{ '/assets/3d/brazo/tapa_base_servo_roll.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">ACOPLE ROTATORIO · ROLL</span>
		<strong><code>cople_giratorio.stl</code></strong>
		<p>Pieza rotatoria con espiga de 8 mm que entra en el rodamiento de la tapa frontal y se atornilla al disco metálico de 25 dientes del servo Roll.</p>
		<a href="{{ '/assets/3d/brazo/cople_giratorio.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">BASE ESTRUCTURAL · GRIPPER · DS3218</span>
		<strong><code>soprote_gripper.stl</code></strong>
		<p>Base estructural de la pinza donde se montan el servo de 20 kg, el husillo trapezoidal T8 y las garras.</p>
		<a href="{{ '/assets/3d/brazo/soprote_gripper.stl' | relative_url }}" download>Descargar STL</a>
	</article>
</div>

## Hubs y piezas de ajuste
{: #adaptadores }

<div class="stl-catalog">
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">ADAPTADOR / CENTRADOR</span>
		<strong><code>hub.stl</code></strong>
		<p>Adaptador o hub utilizado para acoplar una corona dentada a un rodamiento 608ZZ o a una flecha de motor.</p>
		<a href="{{ '/assets/3d/brazo/hub.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">HUB RECEPTOR</span>
		<strong><code>hub_receptor.stl</code></strong>
		<p>Pieza receptora de acoplamiento para centrado de eje o montaje de corona dentro del tren de transmisión.</p>
		<a href="{{ '/assets/3d/brazo/hub_receptor.stl' | relative_url }}" download>Descargar STL</a>
	</article>
	<article class="stl-catalog__item">
		<span class="stl-catalog__meta">POLEA FINAL / REPUESTO</span>
		<strong><code>polea_buena.stl</code></strong>
		<p>Polea final o de repuesto ajustada para acoplar una corona dentada a rodamientos 608ZZ o a flechas de motor.</p>
		<a href="{{ '/assets/3d/brazo/polea_buena.stl' | relative_url }}" download>Descargar STL</a>
	</article>
</div>

<div class="control-web-warning">
	<strong>Los STL requieren revisión dimensional antes de imprimir.</strong>
	<p>Esta página describe la función reportada de cada pieza, pero no reemplaza planos acotados, tolerancias del ajuste, orientación de impresión ni parámetros de laminado.</p>
</div>

<script type="importmap">
	{
		"imports": {
			"three": "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js",
			"three/addons/": "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/"
		}
	}
</script>
<script type="module" src="{{ '/assets/js/pcb-stl-viewer.js' | relative_url }}?v=6"></script>

## Navegación del proyecto

- [Diseño y ensamble](dum-e-diseno-ensamble.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Etapa de control](dum-e-etapa-control.md)
- [Inicio de D.U.M-E](index.md)
