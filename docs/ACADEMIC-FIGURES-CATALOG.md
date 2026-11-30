# Catálogo de figuras académicas

Veinte representaciones disponibles en `/#/exportaciones` (modelo M11). El orden y la columna «#» sirven sólo como índice; la numeración del documento se decide aparte. Títulos y archivos corresponden a los parámetros iniciales.

| #   | Módulo       | Identificador                       | Representación                                                                             | Parámetros                                                   | Archivo base                             |
| --- | ------------ | ----------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | ---------------------------------------- |
| 1   | Dashboard    | `dashboard-response-time`           | Tiempo de respuesta del servidor según la cantidad de usuarios concurrentes                | Carga operativa (n), Umbral de respuesta, Escala gráfica     | `serverlab-tiempo-respuesta-n500`        |
| 2   | Límites      | `limits-zero-approach`              | Límite del tiempo de respuesta cuando la carga se aproxima a cero por la derecha           | Distancia de aproximación                                    | `serverlab-limite-carga-inicial`         |
| 3   | Límites      | `limits-capacity-approach`          | Límite del tiempo de respuesta cuando la carga se aproxima a la capacidad por la izquierda | Distancia de aproximación                                    | `serverlab-limite-capacidad`             |
| 4   | Límites      | `limits-continuity-500`             | Continuidad de R(n) en n = 500 usuarios                                                    | Distancia de aproximación                                    | `serverlab-continuidad-n500`             |
| 5   | Derivadas    | `derivatives-tangent`               | Tiempo de respuesta y recta tangente en n = 500                                            | Punto de tangencia (n)                                       | `serverlab-recta-tangente-n500`          |
| 6   | Derivadas    | `derivatives-first`                 | Primera derivada del tiempo de respuesta, R′(n)                                            | Punto marcado (n), Escala gráfica                            | `serverlab-primera-derivada`             |
| 7   | Derivadas    | `derivatives-second`                | Segunda derivada del tiempo de respuesta, R″(n)                                            | Punto marcado (n), Escala gráfica                            | `serverlab-segunda-derivada`             |
| 8   | Integrales   | `integrals-rate-area`               | Tasa total y área bajo la curva en [0 s; 60 s]                                             | Límite inferior a, Límite superior b                         | `serverlab-tasa-transferencia-0-60s`     |
| 9   | Integrales   | `integrals-inbound-rate`            | Tasa de entrada y área bajo la curva en [0 s; 60 s]                                        | Límite inferior a, Límite superior b                         | `serverlab-tasa-entrada-0-60s`           |
| 10  | Integrales   | `integrals-outbound-rate`           | Tasa de salida y área bajo la curva en [0 s; 60 s]                                         | Límite inferior a, Límite superior b                         | `serverlab-tasa-salida-0-60s`            |
| 11  | Integrales   | `integrals-accumulated-data`        | Datos acumulados totales en [0 s; 60 s]                                                    | Límite inferior a, Límite superior b                         | `serverlab-datos-acumulados-0-60s`       |
| 12  | Integrales   | `integrals-inbound-accumulated`     | Datos acumulados recibidos en [0 s; 60 s]                                                  | Límite inferior a, Límite superior b                         | `serverlab-acumulado-entrada-0-60s`      |
| 13  | Integrales   | `integrals-outbound-accumulated`    | Datos acumulados enviados en [0 s; 60 s]                                                   | Límite inferior a, Límite superior b                         | `serverlab-acumulado-salida-0-60s`       |
| 14  | Integrales   | `integrals-example-0-30`            | Tasa total y área bajo la curva en [0 s; 30 s]                                             | fijos                                                        | `serverlab-integral-0-30s`               |
| 15  | Integrales   | `integrals-example-10-20`           | Tasa total y área bajo la curva en [10 s; 20 s]                                            | fijos                                                        | `serverlab-integral-10-20s`              |
| 16  | Optimización | `optimization-response-region`      | Tiempo de respuesta y región factible para un máximo de 500 ms                             | Umbral de respuesta L, Carga de análisis (n), Escala gráfica | `serverlab-optimizacion-500ms`           |
| 17  | Optimización | `optimization-integer-verification` | Verificación del máximo entero para un máximo de 500 ms                                    | Umbral de respuesta L                                        | `serverlab-verificacion-entera-500ms`    |
| 18  | Optimización | `optimization-threshold-capacity`   | Relación entre el umbral de respuesta y la capacidad operativa máxima                      | Umbral de respuesta L                                        | `serverlab-capacidad-segun-umbral`       |
| 19  | Optimización | `optimization-scenario-300`         | Tiempo de respuesta y región factible para un máximo de 300 ms                             | Carga de análisis (n), Escala gráfica                        | `serverlab-optimizacion-escenario-300ms` |
| 20  | Optimización | `optimization-scenario-500`         | Tiempo de respuesta y región factible para un máximo de 500 ms                             | Carga de análisis (n), Escala gráfica                        | `serverlab-optimizacion-escenario-500ms` |

## Observaciones de uso

- `optimization-scenario-500` coincide con la región factible con sus parámetros iniciales; no conviene incluir ambas.
- Las figuras por flujo usan los mismos ejes de tiempo; revisar la escala vertical al compararlas.
- En la capacidad el eje vertical es logarítmico; en continuidad, carga inicial y verificación entera no comienza en cero.
- La selección para el documento y los archivos están en [academic-delivery](academic-delivery/README.md). Las muestras de M08 son del modelo anterior.
- La recta tangente usa una ventana adaptativa alrededor del punto: para n = 500, de 350 a 650 usuarios.
- En la región factible, el usuario siguiente y la carga de análisis se omiten cuando quedarían sobre el máximo; la figura lo explica.
