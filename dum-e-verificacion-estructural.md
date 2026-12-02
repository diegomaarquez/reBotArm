---
layout: default
title: Verificación estructural y gripper
parent: D.U.M-E
nav_order: 3
---

# Verificación estructural y gripper

<div class="site-page-intro">
	<p class="site-eyebrow">ANÁLISIS PRELIMINAR · PLA Y ACERO INOXIDABLE</p>
	<p class="site-page-lead">El reporte comprueba una sección de soporte y el cortante de un eje. Su cálculo del husillo se conserva como referencia de la propuesta original, pero no aplica al gripper impreso instalado.</p>
</div>

## Esfuerzo flector en el soporte de PLA

El cálculo del reporte usa una sección rectangular `b = 12 mm`, `h = 8 mm`, un voladizo `L = 45 mm` y la carga nominal de 14,72 N multiplicada por `FS = 3`.

El reporte adopta para el PLA una resistencia a la fluencia nominal `σ_y ≈ 55 MPa` y un módulo de elasticidad `E ≈ 3,5 GPa`. Estos valores dependen del filamento y de la orientación de impresión; no son propiedades garantizadas de cualquier pieza fabricada en PLA.

```text
F_diseño = 14,72 N · 3 = 44,16 N
I_x = (b · h³) / 12
    = (12 mm · 8³ mm³) / 12
    = 512 mm⁴

M_f = F_diseño · L = 44,16 N · 45 mm
σ_trabajo = (M_f · c) / I_x
           = (44,16 · 45 · 4) / 512
           = 15,52 MPa
```

Con el límite de fluencia nominal de PLA `σ_y ≈ 55 MPa` usado en el reporte:

```text
η = σ_y / σ_trabajo = 55,0 / 15,52 ≈ 3,54
```

`η ≈ 3,54` es la razón entre el límite nominal del material y el esfuerzo calculado ya con la carga multiplicada por 3. No es una certificación del factor de seguridad real de una pieza impresa: anisotropía, orientación, perímetros, vacíos, concentraciones de esfuerzo, temperatura y uniones pueden reducir la resistencia efectiva.

## Cortante doble en ejes AISI 304

El reporte considera ejes de diámetro `d = 8 mm`, carga de diseño `V = 44,16 N` y dos planos de cortante:

```text
A_eje = π · d² / 4
τ_corte = V / (2 · A_eje)
        = 44,16 / [2 · (π · 8² / 4)]
        ≈ 0,44 MPa
```

El documento compara este esfuerzo con `τ_y ≈ 215 MPa` para AISI 304. Esta comparación solo cubre cortante simple idealizado del eje AISI 304 del análisis; no debe aplicarse a los tres ejes del gripper, que son de acero 6065. Tampoco sustituye la revisión de flexión del eje, apoyos, holguras, rodamientos, fatiga, fijaciones ni concentraciones de carga.

## Cálculo del reporte original: no aplicable al gripper fabricado

El reporte original propuso un husillo T8 de paso `P = 2 mm = 0,002 m`, eficiencia `η = 0,42` y torque de servo `τ_servo = 0,98 N·m`. En el prototipo, ese husillo se sustituyó por un tornillo impreso en 3D con un elemento dentado en la entrada, accionado por un servo DS3218 de clase 20 kgf·cm y conectado a tres garras. Por ello, el cálculo siguiente es solo una referencia del diseño descartado:

```text
F_lineal = (2π · η · τ_servo) / P
         = (2π · 0,42 · 0,98) / 0,002
         ≈ 1.293 N

F_retención = 2 · μ_s · F_lineal
            = 2 · 0,65 · 1.293
            ≈ 1.680 N
```

El reporte asume un coeficiente de fricción `μ_s ≈ 0,65` para las puntas Ecoflex y consigna una fuerza lineal superior a 1.200 N. Estos valores **no describen ni estiman la fuerza del gripper fabricado**. No usar la cifra como carga segura de manipulación; el paso y la geometría del tornillo impreso, las pérdidas de transmisión y la geometría de las garras no están cuantificados. Medir la fuerza de cierre del prototipo.

## Límites de esta verificación

- El modelo de flexión analiza una sola sección y carga puntual; no contiene análisis por elemento finito ni ensayos de carga.
- La resistencia del PLA depende del proceso de impresión y no es isotrópica. Verificar piezas reales en la orientación y configuración indicadas.
- El cálculo del husillo corresponde a un mecanismo que no se instaló. No permite inferir la fuerza de la pinza impresa.
- Limitar fuerza y velocidad durante pruebas del gripper actual; mantener manos fuera de las garras y usar barreras y paro físico.
- No se debe interpretar el margen calculado como una capacidad de carga certificada del manipulador completo.

## Navegación del proyecto

- [Concepto y arquitectura](07-proyecto-dum-e.md)
- [Cálculos y actuadores](dum-e-calculos-actuadores.md)
- [Materiales, fabricación y BOM](dum-e-materiales-seguridad.md)
- [Control y seguridad](dum-e-control-seguridad.md)
- [Inicio de D.U.M-E](index.md)
