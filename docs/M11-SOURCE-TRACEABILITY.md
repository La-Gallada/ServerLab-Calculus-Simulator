# M11 — trazabilidad de fuentes matemáticas

## Fuentes consultadas

| Fuente                                             | Expresión o resultado confirmado                                         | Uso en ServerLab                                              |
| -------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `ServerLab_M11_Especificacion.pdf`                 | `R(n)=100+400n/(1000-n)`, dominio `0≤n<1000`, umbral principal de 500 ms | Configuración de respuesta, límites, derivadas y optimización |
| Documento académico colaborativo, apartados 9 y 12 | `T_entrada(t)=1+0.02t` MB/s y `T_salida(t)=4+0.10t` MB/s                 | Flujos de transferencia e integrales                          |
| Documento académico colaborativo, apartados 9 y 12 | 96 MB recibidos, 420 MB enviados, 516 MB totales en `[0,60]`             | Casos de validación y visualización acumulada                 |

Las ecuaciones de transferencia se recuperaron visualmente de las ecuaciones incrustadas del documento autorizado, porque su extracción de texto no preservaba la notación matemática. No se dedujeron coeficientes a partir de los acumulados y no se modificó el documento fuente.

## Matriz de verificación

| Expresión                   | Resultado esperado                  | Prueba o consumidor                                |
| --------------------------- | ----------------------------------- | -------------------------------------------------- |
| `R(500)`                    | 500 ms                              | motor, Dashboard, continuidad y optimización       |
| `R(499)` / `R(501)`         | 498.403194 / 501.603206 ms          | laboratorio de límites                             |
| `R'(500)` / `R''(500)`      | 1.6 ms/usuario / 0.0064 ms/usuario² | laboratorio de derivadas                           |
| `∫₀⁶⁰ T_entrada`            | 96 MB                               | motor de transferencia y laboratorio de integrales |
| `∫₀⁶⁰ T_salida`             | 420 MB                              | motor de transferencia y laboratorio de integrales |
| `∫₀⁶⁰ (T_entrada+T_salida)` | 516 MB                              | Dashboard, figuras y exportaciones                 |
| `R(n)≤500`                  | `n≤500`                             | optimizador binario y figura de región factible    |

## Discrepancia documentada

La tabla original de aproximación alrededor de `n=500` contenía valores no consistentes con la función confirmada. ServerLab utiliza el motor puro: `R(499)≈498.403194`, `R(500)=500` y `R(501)≈501.603206`. Esta corrección sólo se documenta en la aplicación; el documento del grupo no fue editado.

## Verificación al cierre

En el cierre se contrastaron, con la copia local del documento del grupo (no versionada), la imagen de la ecuación de R(n), el cuadro de las tres tasas y los desarrollos de las integrales de 96, 420 y 516 MB: coinciden con la configuración. Las tablas de límites, derivadas y optimización se contrastaron con la especificación M11 ([coherence.txt](evidence/M11/coherence.txt)). Los documentos separados de límites y derivadas que cita la especificación no se revisaron directamente. No se consultó ni se editó el documento en línea.
