# Índice de figuras — ServerLab, modelo M11

**Aprobación académica pendiente.** Las figuras representan un modelo hipotético; no son mediciones de un servidor real.

Simulador: <https://serverlab-calculus-simulator.pages.dev/> · Modelo `serverlab-group4-response-transfer-v2` (`group4-alignment-2026-11`, provisional) · Generado con la compilación M11.1, con las gráficas corregidas.

El número del documento es una propuesta y debe ajustarse al formato del curso.

## 13.1. Herramienta interactiva de visualización matemática

Usa capturas de la aplicación y el código QR. Las capturas van en el ZIP del paquete y no se versionan.

## 13.2. Representaciones de las funciones

### Figura 01 — Tiempo de respuesta del servidor según la cantidad de usuarios concurrentes

- **Número recomendado:** Figura 1 del apartado 13
- **Archivo:** `png/FIG-01-serverlab-tiempo-respuesta-n500.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tiempo de respuesta del servidor según la cantidad de usuarios concurrentes
- **Función representada:** R(n) = 100 + 400n/(1000 − n)
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Carga operativa: 500 usuarios; Umbral: 500 ms; Vista: 0 a 800 usuarios
- **Interpretación matemática:** R es creciente y cada vez más empinada: R(0) = 100 ms, R(500) = 500 ms y R(800) = 1 700 ms. Con un umbral de 500 ms, el máximo es 500 usuarios. La línea en 1 000 usuarios no es un punto de la función.
- **Apartado recomendado:** 13.2. Representaciones de las funciones
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 02 — Tasa total y área bajo la curva en [0 s; 60 s]

- **Número recomendado:** Figura 2 del apartado 13
- **Archivo:** `png/FIG-02-serverlab-tasa-transferencia-0-60s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tasa total y área bajo la curva en [0 s; 60 s]
- **Función representada:** T(t) = 5 + 0,12t, suma de T_entrada(t) = 1 + 0,02t y T_salida(t) = 4 + 0,10t (MB/s)
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 0 s; Límite superior b: 60 s; Datos transferidos D(a,b): 516 MB
- **Interpretación matemática:** La tasa total crece de 5 a 12,2 MB/s. El área en [0, 60] equivale a 516 MB: 96 MB recibidos más 420 MB enviados (≈ 81,4 % de salida).
- **Apartado recomendado:** 13.2. Representaciones de las funciones
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

## 13.3. Representaciones de límites

### Figura 03 — Límite del tiempo de respuesta cuando la carga se aproxima a cero por la derecha

- **Número recomendado:** Figura 3 del apartado 13
- **Archivo:** `png/FIG-03-serverlab-limite-carga-inicial.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Límite del tiempo de respuesta cuando la carga se aproxima a cero por la derecha
- **Función representada:** R(n) = 100 + 400n/(1000 − n); lím n→0⁺
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Caso de límite: n → 0⁺ (por la derecha); Distancia seleccionada: 0,1
- **Interpretación matemática:** El límite por la derecha en 0 es 100 ms, el tiempo base teórico. La escala vertical no comienza en cero.
- **Apartado recomendado:** 13.3. Representaciones de límites
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 04 — Límite del tiempo de respuesta cuando la carga se aproxima a la capacidad por la izquierda

- **Número recomendado:** Figura 4 del apartado 13
- **Archivo:** `png/FIG-04-serverlab-limite-capacidad.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Límite del tiempo de respuesta cuando la carga se aproxima a la capacidad por la izquierda
- **Función representada:** R(n) = 100 + 400n/(1000 − n); lím n→1000⁻
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Caso de límite: n → 1000⁻ (por la izquierda); Distancia seleccionada: 0,1
- **Interpretación matemática:** Al acercarse a 1 000 por la izquierda, R crece sin cota (+∞). La asíntota vertical representa una saturación idealizada; R(1000) no existe. Eje vertical logarítmico.
- **Apartado recomendado:** 13.3. Representaciones de límites
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 05 — Continuidad de R(n) en n = 500 usuarios

- **Número recomendado:** Figura 5 del apartado 13
- **Archivo:** `png/FIG-05-serverlab-continuidad-n500.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Continuidad de R(n) en n = 500 usuarios
- **Función representada:** R(n) = 100 + 400n/(1000 − n); lím n→500
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Distancia bilateral: 0,1 usuarios
- **Interpretación matemática:** Los límites laterales y R(500) coinciden en 500 ms: R es continua en n = 500. Los puntos de aproximación quedan muy próximos entre sí; la tabla de la aplicación muestra sus valores.
- **Apartado recomendado:** 13.3. Representaciones de límites
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

## 13.4. Representaciones de derivadas

### Figura 06 — Tiempo de respuesta y recta tangente en n = 500

- **Número recomendado:** Figura 6 del apartado 13
- **Archivo:** `png/FIG-06-serverlab-recta-tangente-n500.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tiempo de respuesta y recta tangente en n = 500
- **Función representada:** R(n) y su tangente y = 500 + 1,6(n − 500)
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Punto de tangencia: 500 usuarios; Ventana: 350 a 650 usuarios
- **Interpretación matemática:** La tangente toca a R en (500; 500 ms) con pendiente R′(500) = 1,6 ms/usuario. Aproxima a R cerca del punto y queda por debajo de la curva, porque R es convexa. Vista ampliada de 350 a 650 usuarios.
- **Apartado recomendado:** 13.4. Representaciones de derivadas
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 07 — Primera derivada del tiempo de respuesta, R′(n)

- **Número recomendado:** Figura 7 del apartado 13
- **Archivo:** `png/FIG-07-serverlab-primera-derivada.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Primera derivada del tiempo de respuesta, R′(n)
- **Función representada:** R′(n) = 400 000/(1000 − n)²
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Punto marcado: 500 usuarios; Escala: logarítmica
- **Interpretación matemática:** R′ > 0 y creciente: 0,4 en n = 0; 1,6 en 500; 40 en 900 y 4 000 en 990 ms/usuario. El deterioro se acelera cerca de la capacidad. Eje vertical logarítmico.
- **Apartado recomendado:** 13.4. Representaciones de derivadas
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 08 — Segunda derivada del tiempo de respuesta, R″(n)

- **Número recomendado:** Sin número (Opcional: incluir si el documento analiza la concavidad.)
- **Archivo:** `png/FIG-08-serverlab-segunda-derivada.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Segunda derivada del tiempo de respuesta, R″(n)
- **Función representada:** R″(n) = 800 000/(1000 − n)³
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Punto marcado: 500 usuarios; Escala: logarítmica
- **Interpretación matemática:** R″ > 0 en todo el dominio: R es cóncava hacia arriba y no tiene punto de inflexión. R″(500) = 0,0064 ms/usuario². Eje vertical logarítmico.
- **Apartado recomendado:** 13.4. Representaciones de derivadas
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

## 13.5. Representaciones de integrales

### Figura 09 — Tasa de entrada y área bajo la curva en [0 s; 60 s]

- **Número recomendado:** Figura 8 del apartado 13
- **Archivo:** `png/FIG-09-serverlab-tasa-entrada-0-60s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tasa de entrada y área bajo la curva en [0 s; 60 s]
- **Función representada:** T_entrada(t) = 1 + 0,02t (MB/s)
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 0 s; Límite superior b: 60 s; Datos transferidos D(a,b): 96 MB
- **Interpretación matemática:** La entrada crece de 1 a 2,2 MB/s. La integral en [0, 60] es el área sombreada: 96 MB recibidos.
- **Apartado recomendado:** 13.5. Representaciones de integrales
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 10 — Tasa de salida y área bajo la curva en [0 s; 60 s]

- **Número recomendado:** Figura 9 del apartado 13
- **Archivo:** `png/FIG-10-serverlab-tasa-salida-0-60s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tasa de salida y área bajo la curva en [0 s; 60 s]
- **Función representada:** T_salida(t) = 4 + 0,10t (MB/s)
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 0 s; Límite superior b: 60 s; Datos transferidos D(a,b): 420 MB
- **Interpretación matemática:** La salida crece de 4 a 10 MB/s. La integral en [0, 60] es 420 MB enviados, unas 4,38 veces lo recibido. La escala vertical es distinta de la figura 09.
- **Apartado recomendado:** 13.5. Representaciones de integrales
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 11 — Datos acumulados totales en [0 s; 60 s]

- **Número recomendado:** Sin número (Opcional: repite el resultado de la figura 02.)
- **Archivo:** `png/FIG-11-serverlab-datos-acumulados-0-60s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Datos acumulados totales en [0 s; 60 s]
- **Función representada:** A(t) = 5t + 0,06t² (MB)
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 0 s; Límite superior b: 60 s; Datos transferidos D(a,b): 516 MB
- **Interpretación matemática:** A es creciente y convexa; A(60) − A(0) = 516 MB. Los datos son la diferencia de alturas, no un área bajo A.
- **Apartado recomendado:** 13.5. Representaciones de integrales
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 12 — Datos acumulados recibidos en [0 s; 60 s]

- **Número recomendado:** Sin número (No incluir: repite el resultado de la figura 09.)
- **Archivo:** `png/FIG-12-serverlab-acumulado-entrada-0-60s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Datos acumulados recibidos en [0 s; 60 s]
- **Función representada:** A_entrada(t) = t + 0,01t² (MB)
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 0 s; Límite superior b: 60 s; Datos transferidos D(a,b): 96 MB
- **Interpretación matemática:** A_entrada(60) − A_entrada(0) = 96 MB.
- **Apartado recomendado:** 13.5. Representaciones de integrales
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 13 — Datos acumulados enviados en [0 s; 60 s]

- **Número recomendado:** Sin número (No incluir: repite el resultado de la figura 10.)
- **Archivo:** `png/FIG-13-serverlab-acumulado-salida-0-60s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Datos acumulados enviados en [0 s; 60 s]
- **Función representada:** A_salida(t) = 4t + 0,05t² (MB)
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 0 s; Límite superior b: 60 s; Datos transferidos D(a,b): 420 MB
- **Interpretación matemática:** A_salida(60) − A_salida(0) = 420 MB.
- **Apartado recomendado:** 13.5. Representaciones de integrales
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 14 — Tasa total y área bajo la curva en [0 s; 30 s]

- **Número recomendado:** Sin número (No incluir salvo que el documento desarrolle este intervalo.)
- **Archivo:** `png/FIG-14-serverlab-integral-0-30s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tasa total y área bajo la curva en [0 s; 30 s]
- **Función representada:** T(t) = 5 + 0,12t en [0, 30]
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 0 s; Límite superior b: 30 s; Datos transferidos D(a,b): 204 MB
- **Interpretación matemática:** Durante los primeros 30 s se transfieren 204 MB.
- **Apartado recomendado:** 13.5. Representaciones de integrales
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 15 — Tasa total y área bajo la curva en [10 s; 20 s]

- **Número recomendado:** Sin número (No incluir salvo que el documento desarrolle este intervalo.)
- **Archivo:** `png/FIG-15-serverlab-integral-10-20s.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tasa total y área bajo la curva en [10 s; 20 s]
- **Función representada:** T(t) = 5 + 0,12t en [10, 20]
- **Dominio:** 0 ≤ t ≤ 60 s, con 0 ≤ a ≤ b.
- **Parámetros:** Límite inferior a: 10 s; Límite superior b: 20 s; Datos transferidos D(a,b): 68 MB
- **Interpretación matemática:** Entre los segundos 10 y 20 se transfieren 68 MB.
- **Apartado recomendado:** 13.5. Representaciones de integrales
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

## 13.6. Representaciones de optimización

### Figura 16 — Tiempo de respuesta y región factible para un máximo de 500 ms

- **Número recomendado:** Figura 10 del apartado 13
- **Archivo:** `png/FIG-16-serverlab-optimizacion-500ms.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tiempo de respuesta y región factible para un máximo de 500 ms
- **Función representada:** R(n) = 100 + 400n/(1000 − n) con R(n) ≤ 500
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Umbral L: 500 ms; Carga de análisis: 500 usuarios; Vista: enfocada; Máximo entero: 500 usuarios
- **Interpretación matemática:** La región factible es 0 ≤ n ≤ 500. Como R es creciente, el máximo está en la frontera: 500 usuarios. El anillo (intersección) y el punto (máximo y carga) coinciden en n = 500; el usuario 501 se distingue en la figura 17.
- **Apartado recomendado:** 13.6. Representaciones de optimización
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 17 — Verificación del máximo entero para un máximo de 500 ms

- **Número recomendado:** Figura 11 del apartado 13
- **Archivo:** `png/FIG-17-serverlab-verificacion-entera-500ms.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Verificación del máximo entero para un máximo de 500 ms
- **Función representada:** R(n) = 100 + 400n/(1000 − n) alrededor de n = 500
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Umbral L: 500 ms
- **Interpretación matemática:** R(500) = 500 ms cumple el umbral y R(501) ≈ 501,603206 ms lo supera: 500 es el mayor entero admisible. Escala local ampliada.
- **Apartado recomendado:** 13.6. Representaciones de optimización
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 18 — Relación entre el umbral de respuesta y la capacidad operativa máxima

- **Número recomendado:** Sin número (Opcional: análisis de sensibilidad al umbral.)
- **Archivo:** `png/FIG-18-serverlab-capacidad-segun-umbral.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Relación entre el umbral de respuesta y la capacidad operativa máxima
- **Función representada:** n*(L) = 1000(L − 100)/(L + 300)
- **Dominio:** Umbrales de 50 ms a 2 000 ms; solución factible sólo con L ≥ 100 ms.
- **Parámetros:** Umbral seleccionado: 500 ms
- **Interpretación matemática:** La capacidad admitida crece con el umbral cada vez más despacio. Por debajo de 100 ms no hay solución. La escalera entera y la curva continua casi coinciden a esta escala.
- **Apartado recomendado:** 13.6. Representaciones de optimización
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 19 — Tiempo de respuesta y región factible para un máximo de 300 ms

- **Número recomendado:** Sin número (Opcional: sólo si se comparan dos umbrales.)
- **Archivo:** `png/FIG-19-serverlab-optimizacion-escenario-300ms.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tiempo de respuesta y región factible para un máximo de 300 ms
- **Función representada:** R(n) = 100 + 400n/(1000 − n) con R(n) ≤ 300
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Umbral L: 300 ms; Carga de análisis: 500 usuarios; Vista: enfocada; Máximo entero: 333 usuarios
- **Interpretación matemática:** Con 300 ms la frontera es ≈ 333,33 y el máximo entero 333 usuarios (R(334) ≈ 300,60 ms). La carga de análisis de 500 usuarios queda en la región no factible.
- **Apartado recomendado:** 13.6. Representaciones de optimización
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.

### Figura 20 — Tiempo de respuesta y región factible para un máximo de 500 ms

- **Número recomendado:** Sin número (No incluir: duplicada.)
- **Archivo:** `png/FIG-20-serverlab-optimizacion-escenario-500ms.png` (SVG, CSV estándar y regional y ficha con el mismo nombre)
- **Título académico:** Tiempo de respuesta y región factible para un máximo de 500 ms
- **Función representada:** R(n) = 100 + 400n/(1000 − n) con R(n) ≤ 500
- **Dominio:** Extensión continua 0 ≤ n < 1000; la operación usa enteros de 0 a 999. n = 1000 no se evalúa.
- **Parámetros:** Umbral L: 500 ms; Carga de análisis: 500 usuarios; Vista: enfocada; Máximo entero: 500 usuarios
- **Interpretación matemática:** Mismo contenido que la figura 16.
- **Apartado recomendado:** 13.6. Representaciones de optimización
- **Fuente:** Elaboración propia del Grupo #4 mediante ServerLab, a partir del modelo matemático hipotético del proyecto de investigación.
