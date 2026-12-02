---
layout: default
title: D.U.M-E
description: Proyecto de un brazo robótico articulado de seis grados de libertad con transmisión por poleas síncronas.
nav_order: 1
has_children: true
---

# D.U.M-E

<div class="site-home-intro">
	<p class="site-eyebrow">PROYECTO FINAL · INTEGRACIÓN MECATRÓNICA</p>
	<p class="site-home-lead">Dispositivo Universal de Manipulación Experimental: propuesta de un brazo robótico articulado de seis grados de libertad para tareas de manipulación y pick and place.</p>
	<div class="site-home-facts">
		<span><strong>6 GDL</strong> brazo articulado</span>
		<span><strong>768,38 mm</strong> alcance geométrico reportado</span>
		<span><strong>1,5 kg</strong> carga nominal de diseño</span>
	</div>
</div>

Este sitio amplía el reporte técnico del reBot-DevArm rediseñado: arquitectura de seis articulaciones, cálculo de torques, transmisiones, verificación estructural, manufactura, ensamble y control. Los resultados numéricos son los consignados o derivados de ese reporte; no sustituyen ensayos del prototipo. Las cargas, fuerzas de agarre y factores de seguridad deben comprobarse en el conjunto fabricado antes de operar.

## Explora el proyecto

<nav class="site-project-navigation" aria-label="Subpáginas del proyecto D.U.M-E">
	<a href="{{ '/07-proyecto-dum-e/' | relative_url }}">
		<span class="site-project-navigation__number">01</span>
		<span class="site-project-navigation__category">SISTEMA MECÁNICO</span>
		<strong>Concepto y arquitectura</strong>
		<span class="site-project-navigation__description">Grados de libertad, función de las articulaciones y dimensiones principales.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-calculos-actuadores/' | relative_url }}">
		<span class="site-project-navigation__number">02</span>
		<span class="site-project-navigation__category">DIMENSIONAMIENTO</span>
		<strong>Cálculos y actuadores</strong>
		<span class="site-project-navigation__description">Torques articulares, relaciones de transmisión y selección reportada de actuadores.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-verificacion-estructural/' | relative_url }}">
		<span class="site-project-navigation__number">03</span>
		<span class="site-project-navigation__category">VERIFICACIÓN</span>
		<strong>Estructura y pinza</strong>
		<span class="site-project-navigation__description">Cálculos de flexión, cortante y fuerza estimada del efector final.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-materiales-seguridad/' | relative_url }}">
		<span class="site-project-navigation__number">04</span>
		<span class="site-project-navigation__category">MANUFACTURA</span>
		<strong>Materiales y BOM</strong>
		<span class="site-project-navigation__description">Parámetros de impresión, tolerancias, componentes y tiempos estimados.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-diseno-ensamble/' | relative_url }}">
		<span class="site-project-navigation__number">05</span>
		<span class="site-project-navigation__category">CAD Y MECÁNICA</span>
		<strong>Diseño y ensamble</strong>
		<span class="site-project-navigation__description">Metodología paramétrica y secuencia de integración de las articulaciones.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-control-seguridad/' | relative_url }}">
		<span class="site-project-navigation__number">06</span>
		<span class="site-project-navigation__category">ELECTRÓNICA Y OPERACIÓN</span>
		<strong>Control y seguridad</strong>
		<span class="site-project-navigation__description">Alimentación, drivers, cinemática, perfiles de movimiento y limitaciones de seguridad.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-etapa-control/' | relative_url }}">
		<span class="site-project-navigation__number">07</span>
		<span class="site-project-navigation__category">ELECTRÓNICA · CONTROL</span>
		<strong>Etapa de control</strong>
		<span class="site-project-navigation__description">DualMCU ESP32 + RP2040, señales de drivers y PWM de los servomotores.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-etapa-potencia/' | relative_url }}">
		<span class="site-project-navigation__number">08</span>
		<span class="site-project-navigation__category">PCB · POTENCIA</span>
		<strong>Etapa de potencia</strong>
		<span class="site-project-navigation__description">Diagrama eléctrico, vista Gerber y modelo 3D de la distribución de alimentación.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-codigo-control-web/' | relative_url }}">
		<span class="site-project-navigation__number">09</span>
		<span class="site-project-navigation__category">SOFTWARE · INTERFAZ WEB</span>
		<strong>Código del control web</strong>
		<span class="site-project-navigation__description">Análisis del HTML, controles, protocolo WebSocket, simulación y seguridad.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-presentacion/' | relative_url }}">
		<span class="site-project-navigation__number">10</span>
		<span class="site-project-navigation__category">DOCUMENTACIÓN</span>
		<strong>Presentación</strong>
		<span class="site-project-navigation__description">Consulta la presentación de D.U.M-E o descarga el archivo PowerPoint.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
</nav>
