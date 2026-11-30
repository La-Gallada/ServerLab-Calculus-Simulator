# Validación matemática

Valores del modelo M11 (`serverlab-group4-response-transfer-v2`). Se comprueban en `src/math/` contra el motor, con tolerancias de punto flotante únicamente en afirmaciones decimales. Los valores del modelo anterior quedan en el historial de Git y en los informes de M02–M10.

| Cálculo                            | Resultado                            |
| ---------------------------------- | ------------------------------------ |
| R(0), R(499), R(500), R(501)       | 100; 498,403194; 500; 501,603206 ms  |
| R(900), R(990), R(999)             | 3 700; 39 700; 399 700 ms            |
| R′(0), R′(500), R′(900), R′(990)   | 0,4; 1,6; 40; 4 000 ms/usuario       |
| R″(0), R″(500), R″(900), R″(990)   | 0,0008; 0,0064; 0,8; 800 ms/usuario² |
| ΔR(500)                            | 1,603206 ms                          |
| Entrada, salida y total en [0, 60] | 96; 420; 516 MB                      |
| Total en [0, 30] y [10, 20]        | 204; 68 MB                           |
| Máximo para 100, 300, 500 ms       | 0; 333; 500 usuarios                 |
| Máximo para 1 000 y 399 700 ms     | 692; 999 usuarios                    |

Para 500 ms la frontera continua es exactamente 500 y R(501) ≈ 501,603206 supera el umbral. Para 300 ms la frontera es ≈ 333,33 y la solución operativa es 333.

`src/math/optimization.test.ts` verifica los 1 000 umbrales exactos L = R(n) y sus vecinos en coma flotante. La correspondencia con las fuentes está en [M11-SOURCE-TRACEABILITY.md](M11-SOURCE-TRACEABILITY.md) y [evidence/M11/coherence.txt](evidence/M11/coherence.txt).
