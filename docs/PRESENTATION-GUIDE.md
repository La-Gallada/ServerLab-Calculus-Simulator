# Guía de exposición

Propuesta de demostración de **unos 5 minutos** (ajustable entre 4 y 6). No es una duración oficial: confirmar el tiempo asignado.

Los valores corresponden al modelo provisional y están fijados en `src/math/presentation.test.ts`.

## Preparación

- Abrir <https://serverlab-calculus-simulator.pages.dev/> y recargar (cada recarga restablece los valores).
- Zoom del navegador al 100 % o 90 %; cerrar otras pestañas.
- Tener listo el plan sin conexión.

## Guion

| Tiempo    | Acción en pantalla                                                                | Resultado esperado                                                                      | Qué decir                                                                                                         |
| --------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 0:00–0:30 | Dashboard                                                                         | 500 usuarios, 500 ms                                                                    | «ServerLab aplica Cálculo I a un servidor web hipotético. No mide un servidor real.»                              |
| 0:30–1:00 | Señalar las tarjetas                                                              | 1,6 ms/usuario; 516 MB (96 de entrada y 420 de salida); máximo 500 usuarios para 500 ms | «Cada indicador sale de una herramienta del cálculo.»                                                             |
| 1:00–1:20 | Mover usuarios a 900                                                              | 3 700 ms; «Umbral excedido»                                                             | «Con 400 usuarios más, la respuesta se multiplica por más de siete.»                                              |
| 1:20–2:00 | Límites → «Continuidad»; luego «Capacidad» y pulsar 1, 0,1 y 0,01                 | 500 ms por ambos lados; 399 700; 3 999 700; 39 999 700 ms                               | «En 500 la función es continua. Al acercarse a 1 000 por la izquierda crece sin cota; en 1 000 no está definida.» |
| 2:00–2:50 | Derivadas; deslizar a 900                                                         | R′(900) = 40 ms/usuario; ΔR(900) ≈ 40,40404 ms                                          | «La derivada es la pendiente instantánea; el usuario siguiente cuesta algo más porque la curva es convexa.»       |
| 2:50–3:30 | Integrales: alternar Entrada, Salida y Total; «Cargar ejemplo [10, 20]» con Total | 96, 420 y 516 MB; después 68 MB                                                         | «La integral convierte una tasa en MB/s en una cantidad en MB; el total es la suma de los dos flujos.»            |
| 3:30–4:20 | Optimización: preset 500 ms, verificación; luego 300 ms                           | 500 usuarios; R(501) ≈ 501,603206; con 300 ms, 333                                      | «Como R es creciente, el máximo está en la frontera. Con 300 ms se redondea hacia el entero que todavía cumple.»  |
| 4:20–4:40 | Botón **Exportar** de la región factible                                          | Vista previa con fondo blanco                                                           | «Las figuras salen de los mismos datos.»                                                                          |
| 4:40–5:00 | Acerca de                                                                         | Limitaciones                                                                            | «El modelo es hipotético y está pendiente de aprobación final.»                                                   |

## Preguntas posibles

**¿De dónde salen las funciones?** Son las hipótesis del documento del grupo; no se ajustaron a mediciones.

**¿Por qué no se puede evaluar R(1000)?** El denominador 1000 − n se anula. El límite por la izquierda es +∞, que no es un valor de la función.

**¿Qué diferencia hay entre R′(900) y ΔR(900)?** R′ es la pendiente en el punto (40 ms por usuario); ΔR es el cambio real al sumar un usuario (≈ 40,40 ms). Como R″ > 0, ΔR es mayor que R′.

**¿Por qué no se resuelve la optimización con R′(n) = 0?** R′ nunca es cero: no hay máximo interior. La restricción R(n) ≤ L determina el máximo en la frontera.

**¿Por qué 333 y no 334 con 300 ms?** La frontera continua es ≈ 333,33; los usuarios son enteros y R(334) ≈ 300,60 ms supera 300. Con 500 ms la frontera es exactamente 500.

**¿Qué representa el área bajo T(t)?** Los MB transferidos en el intervalo. En A(t) no es un área sino la diferencia A(b) − A(a).

**¿Se podría aplicar a un servidor real?** Habría que medirlo, ajustar un modelo y validar su error. Eso está fuera del alcance.

**¿Cómo se comprobaron los cálculos?** Con pruebas automatizadas: valores de referencia, diferencias finitas, integración numérica y las 1 000 fronteras de la optimización.

**¿Se usó inteligencia artificial?** Responder según la política del curso y lo ocurrido: el repositorio documenta apoyo de agentes de programación y los recursos gráficos originales declaran generación con IA.

## Si falla la conexión

1. **Copia local** (no necesita internet si las dependencias ya están instaladas). Preparar antes con `npm ci` y `npm run build`; en la exposición:

```powershell
node scripts/serve-dist.mjs
```

Abrir <http://127.0.0.1:4173>. Probar este paso con la red desconectada antes del día de la exposición.

2. **Sin equipo preparado:** exportar antes desde la aplicación las figuras que se vayan a mostrar y llevarlas en una memoria. Las de `docs/academic-delivery/` son del modelo anterior: no usarlas.
