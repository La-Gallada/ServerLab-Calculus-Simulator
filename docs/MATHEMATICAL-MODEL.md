# Modelo matemático provisional

**Estado:** alineado en M11 con el contenido confirmado por el Grupo #4; resultados hipotéticos, no mediciones de servidores reales.

**Implementación M02:** las fórmulas están centralizadas en `src/math/` y sus parámetros inmutables en `src/config/model.ts`. Ningún componente React calcula ni redondea resultados matemáticos.

## Tiempo de respuesta

\[
R(n)=100+\frac{400n}{1000-n}, \quad 0\le n<1000
\]

`n` representa usuarios concurrentes y `R(n)` milisegundos. Para controles del simulador, `n` es entero en `[0, 999]`; para límites y derivadas se usa la extensión continua. `C=1000` es la capacidad de referencia. En `n=1000` la función no está definida.

\[
R'(n)=\frac{400000}{(1000-n)^2}\quad\text{ms/usuario},\qquad
R''(n)=\frac{800000}{(1000-n)^3}\quad\text{ms/usuario²}
\]

Interpretación: `R'(n)` es una tasa instantánea, no el incremento discreto `R(n+1)-R(n)`. Como `R'` y `R''` son positivas dentro del dominio, el tiempo aumenta y su crecimiento se acelera. Los límites son `lim n→0⁺ R(n)=100` ms, `lim n→1000⁻ R(n)=+∞` y `lim n→500 R(n)=R(500)=500` ms.

## Transferencia

\[
T_{entrada}(t)=1+0.02t,\qquad T_{salida}(t)=4+0.10t\quad\text{MB/s},\quad 0\le t\le60
\]

\[
T_{total}(t)=5+0.12t,\qquad A_{total}(t)=5t+0.06t^2\quad\text{MB}
\]

Para `[a,b]`, `D(a,b)=A(b)-A(a)`. En `[0,60]`: entrada 96 MB, salida 420 MB y total 516 MB. Nunca mezclar unidades: `T` es tasa (MB/s) y `A`, `D` son cantidades (MB).

## Optimización

Para un umbral `L` en ms, se resuelve `R(n)≤L`:

\[
n\le\frac{1000(L-100)}{L+300}
\]

Para usuarios enteros: si `L < 100`, no hay carga factible; si `L = 100`, sólo `n=0`; en otro caso el motor verifica el máximo mediante búsqueda binaria, limitado a 999.

Nota de implementación (M09): en coma flotante el piso de la expresión puede quedar un usuario por debajo en L = R(n). El motor obtiene por ello el mayor entero con R(m) ≤ L mediante búsqueda binaria sobre R; la expresión se usa para la frontera continua. El modelo no cambia. Un umbral negativo es una entrada inválida.

## Validación independiente

| Caso                           |         Resultado calculado | Estado                      |
| ------------------------------ | --------------------------: | --------------------------- |
| R(0), R(50), R(60)             |            100, 300, 400 ms | coincide                    |
| R(65), R(90), R(99)            |    471.4286, 1900, 19900 ms | coincide                    |
| R'(50), R'(60), R'(65)         | 8, 12.5, 16.3265 ms/usuario | coincide                    |
| T(0), T(30), A(30)             |          5, 11 MB/s; 240 MB | coincide                    |
| D(10,20)                       |                       80 MB | coincide                    |
| máximos para 300, 500, 1000 ms |         50, 66, 81 usuarios | coincide                    |
| R(66), R(67)                   |       488.2353, 506.0606 ms | confirma el corte de 500 ms |
