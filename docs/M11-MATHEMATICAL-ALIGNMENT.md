# M11 — alineación matemática

El modelo continúa siendo hipotético y provisional para fines educativos. La fuente central `src/config/model.ts` define una capacidad de referencia de 1000 usuarios, respuesta base de 100 ms y coeficiente de crecimiento de 400 ms.

La transferencia se modela en el intervalo de 0 a 60 segundos mediante dos flujos lineales: entrada `1+0.02t` MB/s y salida `4+0.10t` MB/s. El flujo total es su suma, `5+0.12t` MB/s. Sus acumulados en 60 segundos son 96 MB, 420 MB y 516 MB respectivamente.

El dominio operativo acepta enteros de 0 a 999. El análisis de límites y derivadas puede usar la extensión continua, sin evaluar la singularidad en `n=1000`.
