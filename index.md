---
layout: default
title: D.U.M-E
description: Proyecto de un brazo robótico articulado de seis grados de libertad con transmisión por poleas síncronas.
nav_order: 1
has_children: true
---

# D.U.M-E

<div class="site-home-intro">
	<div class="site-home-intro__content">
		<p class="site-eyebrow">PROYECTO FINAL · INTEGRACIÓN MECATRÓNICA</p>
		<p class="site-home-lead">Dispositivo Universal de Manipulación Experimental: propuesta de un brazo robótico articulado de seis grados de libertad para tareas de manipulación y pick and place.</p>
		<div class="site-home-facts">
			<span><strong>6 GDL</strong> brazo articulado</span>
			<span><strong>768,38 mm</strong> alcance geométrico reportado</span>
			<span><strong>1,5 kg</strong> carga nominal de diseño</span>
		</div>
	</div>
	<figure class="site-home-intro__visual">
		<img src="{{ '/assets/img/dum-e-hero.svg' | relative_url }}" alt="Ilustración conceptual de un brazo robótico articulado de seis grados de libertad">
		<figcaption><span aria-hidden="true">✦</span> MECÁNICA · CONTROL · MOVIMIENTO</figcaption>
	</figure>
</div>

<p><strong>Integrantes:</strong> Diego Márquez Alemán, Fernando Pérez Peña Zentella y Diego Bravo Pérez.</p>
<p><strong>Documentación del proyecto:</strong> <a href="{{ '/' | absolute_url }}">{{ '/' | absolute_url }}</a></p>

Este sitio documenta el reBot-DevArm rediseñado: arquitectura de seis articulaciones, cálculo de torques, transmisiones, verificación estructural, manufactura, ensamble y control. Los cálculos y especificaciones son referencias de diseño, no mediciones certificadas del prototipo. Las cargas y fuerzas de agarre deben validarse en el conjunto fabricado antes de operar.

## Explora el proyecto

<svg class="site-project-icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
	<symbol id="dum-icon-mechanical" viewBox="0 0 24 24">
		<path d="M5 19 19 5M7 5l12 12M4 12h16M12 4v16"/>
		<circle cx="12" cy="12" r="3.5"/>
		<circle cx="5" cy="5" r="1.5"/><circle cx="19" cy="19" r="1.5"/>
	</symbol>
	<symbol id="dum-icon-calculations" viewBox="0 0 24 24">
		<path d="M5 6h14M5 18h14M8 3l8 18M4 12h5m6 0h5"/>
	</symbol>
	<symbol id="dum-icon-structure" viewBox="0 0 24 24">
		<path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z"/>
		<path d="m8.5 12 2.3 2.3 4.8-5"/>
	</symbol>
	<symbol id="dum-icon-materials" viewBox="0 0 24 24">
		<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/>
		<path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/>
	</symbol>
	<symbol id="dum-icon-cad" viewBox="0 0 24 24">
		<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 0v9m8-4.5-8 4.5-8-4.5"/>
		<circle cx="12" cy="3" r="1.4"/><circle cx="20" cy="7.5" r="1.4"/><circle cx="4" cy="7.5" r="1.4"/>
	</symbol>
	<symbol id="dum-icon-control" viewBox="0 0 24 24">
		<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>
		<path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>
	</symbol>
	<symbol id="dum-icon-board" viewBox="0 0 24 24">
		<rect x="6" y="6" width="12" height="12" rx="2"/>
		<path d="M9 10h6v4H9zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>
	</symbol>
	<symbol id="dum-icon-power" viewBox="0 0 24 24">
		<path d="M13.5 2 5 13h6l-.5 9L19 11h-6l.5-9Z"/>
		<path d="M4 5 2.5 6.5M20 5l1.5 1.5M4 19l-1.5-1.5M20 19l1.5-1.5"/>
	</symbol>
	<symbol id="dum-icon-code" viewBox="0 0 24 24">
		<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"/>
	</symbol>
	<symbol id="dum-icon-presentation" viewBox="0 0 24 24">
		<rect x="3" y="4" width="18" height="13" rx="2"/>
		<path d="M8 21h8m-4-4v4m-5-8 3-3 2 2 4-5"/>
	</symbol>
</svg>

<nav class="site-project-navigation" aria-label="Subpáginas del proyecto D.U.M-E">
	<a href="{{ '/07-proyecto-dum-e/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-mechanical"></use></svg></span>
			<span class="site-project-navigation__category">SISTEMA MECÁNICO</span>
			<span class="site-project-navigation__number">01</span>
		</span>
		<strong>Concepto y arquitectura</strong>
		<span class="site-project-navigation__description">Grados de libertad, función de las articulaciones y dimensiones principales.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-calculos-actuadores/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-calculations"></use></svg></span>
			<span class="site-project-navigation__category">DIMENSIONAMIENTO</span>
			<span class="site-project-navigation__number">02</span>
		</span>
		<strong>Cálculos y actuadores</strong>
		<span class="site-project-navigation__description">Torques articulares, relaciones de transmisión y selección reportada de actuadores.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-verificacion-estructural/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-structure"></use></svg></span>
			<span class="site-project-navigation__category">VERIFICACIÓN</span>
			<span class="site-project-navigation__number">03</span>
		</span>
		<strong>Estructura y pinza</strong>
		<span class="site-project-navigation__description">Cálculos de flexión, cortante y fuerza estimada del efector final.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-materiales-seguridad/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-materials"></use></svg></span>
			<span class="site-project-navigation__category">MANUFACTURA</span>
			<span class="site-project-navigation__number">04</span>
		</span>
		<strong>Materiales y BOM</strong>
		<span class="site-project-navigation__description">Parámetros de impresión, tolerancias, componentes y tiempos estimados.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-diseno-ensamble/index.html' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-cad"></use></svg></span>
			<span class="site-project-navigation__category">CAD Y MECÁNICA</span>
			<span class="site-project-navigation__number">05</span>
		</span>
		<strong>Diseño y ensamble</strong>
		<span class="site-project-navigation__description">Metodología paramétrica y secuencia de integración de las articulaciones.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-piezas-3d/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-cad"></use></svg></span>
			<span class="site-project-navigation__category">IMPRESIÓN 3D · STL</span>
			<span class="site-project-navigation__number">06</span>
		</span>
		<strong>Piezas STL impresas</strong>
		<span class="site-project-navigation__description">Poleas, eslabones, muñeca, soporte Roll y componentes de la pinza disponibles para descargar.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-control-seguridad/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-control"></use></svg></span>
			<span class="site-project-navigation__category">ELECTRÓNICA Y OPERACIÓN</span>
			<span class="site-project-navigation__number">07</span>
		</span>
		<strong>Control y seguridad</strong>
		<span class="site-project-navigation__description">Alimentación, drivers, cinemática, perfiles de movimiento y limitaciones de seguridad.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-etapa-control/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-board"></use></svg></span>
			<span class="site-project-navigation__category">ELECTRÓNICA · CONTROL</span>
			<span class="site-project-navigation__number">08</span>
		</span>
		<strong>Etapa de control</strong>
		<span class="site-project-navigation__description">DualMCU ESP32 + RP2040, señales de drivers y PWM de los servomotores.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-etapa-potencia/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-power"></use></svg></span>
			<span class="site-project-navigation__category">PCB · POTENCIA</span>
			<span class="site-project-navigation__number">09</span>
		</span>
		<strong>Etapa de potencia</strong>
		<span class="site-project-navigation__description">Diagrama eléctrico, vista Gerber y modelo 3D de la distribución de alimentación.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-codigo-control-web/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-code"></use></svg></span>
			<span class="site-project-navigation__category">SOFTWARE · INTERFAZ WEB</span>
			<span class="site-project-navigation__number">10</span>
		</span>
		<strong>Código del control web</strong>
		<span class="site-project-navigation__description">Análisis del HTML, controles, protocolo WebSocket, simulación y seguridad.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-codigo-esp/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-code"></use></svg></span>
			<span class="site-project-navigation__category">FIRMWARE · ESP32</span>
			<span class="site-project-navigation__number">11</span>
		</span>
		<strong>Código del ESP32</strong>
		<span class="site-project-navigation__description">Access Point, servidor WebSocket, validación JSON y retransmisión UART al RP2040.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-codigo-rp2040/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-code"></use></svg></span>
			<span class="site-project-navigation__category">FIRMWARE · RP2040</span>
			<span class="site-project-navigation__number">12</span>
		</span>
		<strong>Código del RP2040</strong>
		<span class="site-project-navigation__description">Recepción UART y control PWM de los servomotores de muñeca y gripper.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
	<a href="{{ '/dum-e-presentacion/' | relative_url }}">
		<span class="site-project-navigation__meta">
			<span class="site-project-navigation__icon"><svg aria-hidden="true"><use href="#dum-icon-presentation"></use></svg></span>
			<span class="site-project-navigation__category">DOCUMENTACIÓN</span>
			<span class="site-project-navigation__number">13</span>
		</span>
		<strong>Presentación</strong>
		<span class="site-project-navigation__description">Consulta la presentación de D.U.M-E o descarga el archivo PowerPoint.</span>
		<span class="site-project-navigation__action">Explorar sección <span aria-hidden="true">↗</span></span>
	</a>
</nav>
