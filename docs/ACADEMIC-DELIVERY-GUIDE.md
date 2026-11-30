# Guía de entrega académica

**Estado: pendiente.** ServerLab es una versión candidata (`1.0.0-rc.1`). Desde M11 el modelo coincide con las funciones del documento del grupo, pero sigue provisional hasta su aprobación final; este material no es la entrega definitiva.

Desarrollado por el Grupo #4. Proyecto de Investigación de Cálculo I. Ingeniería en Sistemas. Universidad Latina de Costa Rica. III Cuatrimestre, 2026. Proyecto estudiantil: no es un producto oficial de la universidad.

Simulador: <https://serverlab-calculus-simulator.pages.dev/>

## Propósito

Mostrar de forma interactiva cómo los límites, las derivadas, las integrales y la optimización permiten analizar el rendimiento de un servidor web **hipotético**. Apoya el apartado 13, «Representaciones gráficas».

## Relación con Ingeniería en Sistemas

| Concepto     | Pregunta que ayuda a responder                                 |
| ------------ | -------------------------------------------------------------- |
| Límites      | ¿Qué ocurre al acercarse a la capacidad de referencia?         |
| Derivadas    | ¿Cuánto empeora la respuesta ante un pequeño aumento de carga? |
| Integrales   | ¿Cuántos datos se transfieren en un periodo con tasa variable? |
| Optimización | ¿Cuál es la mayor carga que cumple un objetivo de respuesta?   |

## Módulos

| Módulo        | Qué hace                                                                                 |
| ------------- | ---------------------------------------------------------------------------------------- |
| Dashboard     | Resume respuesta, pendiente, datos transferidos y carga máxima con controles compartidos |
| Límites       | Aproximación a 0⁺ y a 100⁻, tabla, asíntota y procedimiento                              |
| Derivadas     | R, R′, R″, recta tangente e incremento discreto                                          |
| Integrales    | Área bajo T(t), datos acumulados e integrales definidas                                  |
| Optimización  | Región factible, frontera continua, máximo entero y verificación                         |
| Exportaciones | 20 figuras en PNG, SVG y CSV con ficha académica                                         |
| Acerca de     | Autoría, alcance, modelo y limitaciones                                                  |

## Modelo vigente (provisional)

Fuente: [MATHEMATICAL-MODEL.md](MATHEMATICAL-MODEL.md). Identificador `serverlab-group4-response-transfer-v2`, versión `group4-alignment-2026-11`.

- Tiempo de respuesta: `R(n) = 100 + 400n/(1000 − n)`, con `0 ≤ n < 1000`.
- `R′(n) = 400 000/(1000 − n)²` y `R″(n) = 800 000/(1000 − n)³`.
- Transferencia, con `0 ≤ t ≤ 60`: entrada `1 + 0,02t`, salida `4 + 0,10t`, total `5 + 0,12t` MB/s.
- Datos en `[0, 60]`: 96 MB recibidos, 420 MB enviados, 516 MB totales; `D(a,b) = A(b) − A(a)`.
- Máximo de usuarios: mayor entero con `R(n) ≤ L`; frontera continua `n* = 1000(L − 100)/(L + 300)` si `L ≥ 100`.

| Símbolo | Significado                     | Unidad      |
| ------- | ------------------------------- | ----------- |
| n       | usuarios concurrentes           | usuarios    |
| R(n)    | tiempo de respuesta             | ms          |
| R′(n)   | tasa de cambio de la respuesta  | ms/usuario  |
| R″(n)   | cambio de esa tasa              | ms/usuario² |
| t       | tiempo transcurrido             | s           |
| T(t)    | tasa de transferencia           | MB/s        |
| A(t), D | datos acumulados o transferidos | MB          |
| L       | tiempo máximo permitido         | ms          |

## Limitaciones y diferencia con mediciones

- Las funciones se eligieron como hipótesis; no se ajustaron a datos de ningún servidor.
- Un resultado describe el modelo, no una prueba de carga ni monitoreo.
- La asíntota en 1 000 usuarios es una idealización: no predice una caída real.
- No se modelan CPU, memoria, red, costos ni almacenamiento.
- Superar un umbral significa incumplir un objetivo, no que el servidor falle.

## Exportar gráficas

1. Abrir «Exportaciones» (o el botón **Exportar** de un laboratorio).
2. Elegir figura y parámetros; tema **Académico**, formato **PNG**, 2400 × 1600.
3. Descargar y pulsar **Copiar ficha académica**.

## Incorporarlas al documento

- Insertar el PNG a todo el ancho del texto (unos 16 cm); las anotaciones pequeñas quedan cerca de 7 pt, así que no conviene reducirlo más.
- Asignar la numeración y el título según el formato del curso.
- Añadir la nota: «Nota. Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.»
- Explicar cada figura en el texto; no insertar gráficas sin interpretación.

## Selección recomendada

El [catálogo](ACADEMIC-FIGURES-CATALOG.md) tiene 20 figuras. La propuesta de 11 para el documento está en [la selección recomendada](academic-delivery/SELECCION-RECOMENDADA.md), con el detalle de cada una en [el índice](academic-delivery/INDICE-FIGURAS.md).

## Material y paquete

[academic-delivery/](academic-delivery/README.md) contiene las 20 figuras del modelo M11 con las gráficas corregidas en M11.1 (PNG, SVG, CSV, fichas, QR, índice, selección y manifiesto). El ZIP `ServerLab-Grupo4-Paquete-Academico-M11-Final.zip` añade las capturas y se conserva localmente, sin versionar.

## Pendiente de confirmar con el grupo

- [ ] Funciones, coeficientes y dominios definitivos.
- [ ] Unidades y supuestos redactados en el documento.
- [ ] Ejemplos académicos (500 usuarios, 300 y 500 ms, intervalos de 0–60, 0–30 y 10–20 s).
- [ ] Figuras finales y su numeración.
- [ ] Requisitos de formato, citas y duración de la exposición.
- [ ] Política del curso sobre el apoyo de herramientas de IA y cómo declararlo.
- [ ] Autorización para el contenido señalado en [PRE-PUSH-REVIEW.md](PRE-PUSH-REVIEW.md).

Si cambia el modelo, seguir [MODEL-UPDATE-GUIDE.md](MODEL-UPDATE-GUIDE.md).
