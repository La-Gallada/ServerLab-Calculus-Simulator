# M11 — Alineación matemática con el modelo del Grupo #4

**Fecha:** 30 de noviembre de 2026. **Base:** `5e345b7` (M10). Evidencia: [evidence/M11](evidence/M11/README.md).

## Estado

**Completado y validado en local.** El modelo sigue marcado como provisional hasta la aprobación final del grupo. Sin push ni despliegue. El paquete académico definitivo no se generó.

## Autoría de los cambios

La implementación y la auditoría las inició el agente Astra, que se detuvo al alcanzar su límite de uso. La validación y el cierre se hicieron después, conservando sus cambios.

### Trabajo de Astra

- Modelo `R(n) = 100 + 400n/(1000 − n)`, dominio operativo 0–999, y su efecto en derivadas, límites, optimización y snapshot.
- Transferencia con tres flujos en 0–60 s: entrada `1 + 0,02t`, salida `4 + 0,10t`, total `5 + 0,12t`.
- Dashboard e Integrales con datos recibidos, enviados y totales; continuidad en `n = 500`.
- Figuras de continuidad y por flujo.
- Correcciones de su auditoría: exportaciones de entrada y salida, escala de continuidad, exportación, tabla y procedimiento ligados al flujo elegido.
- Migración de pruebas, cobertura restaurada en Integrales y Optimización y documentos de alineación y trazabilidad.

### Correcciones al cierre

| Hallazgo                                                               | Corrección                                                |
| ---------------------------------------------------------------------- | --------------------------------------------------------- |
| Rótulos encimados («497» y «495») en la verificación del máximo entero | Margen interior en el eje X de `VerificationChart`        |
| E2E esperaba 81 usuarios para 1 000 ms                                 | 692                                                       |
| E2E esperaba la fila CSV regional del modelo anterior                  | `0,5;5,06;`                                               |
| E2E esperaba 60 archivos en el ZIP                                     | 80 (20 figuras × 4)                                       |
| `format:check` fallaba en 15 archivos                                  | Prettier                                                  |
| Límites afirmaba que la continuidad «justifica» el umbral de 500 ms    | Se dice que coincide con el umbral adoptado como criterio |
| Dos textos del generador del paquete dejaron de ser ciertos            | Redacción corregida; el paquete no se regeneró            |
| Documentación y guion con el modelo anterior                           | Actualizados; el paquete de M10 se marca como obsoleto    |

Ninguna prueba se eliminó ni se omitió. Se añadieron valores del guion a `presentation.test.ts`.

## Coherencia matemática

| Comprobación                                 | Resultado                                                      |
| -------------------------------------------- | -------------------------------------------------------------- |
| R en 499–501                                 | Coincide con la tabla recalculada de la especificación         |
| R′ y R″ en 0, 500, 900, 990                  | 0,4 / 1,6 / 40 / 4 000 y 0,0008 / 0,0064 / 0,8 / 800           |
| Máximo para 100, 300, 500, 1 000, 399 700 ms | 0, 333, 500, 692, 999                                          |
| Entrada, salida, total en [0, 60]            | 96, 420, 516 MB; coinciden con las ecuaciones del documento    |
| Dominio                                      | R(1000) no se evalúa; umbrales menores que 100 ms sin solución |

Detalle: [coherence.txt](evidence/M11/coherence.txt) y [trazabilidad](M11-SOURCE-TRACEABILITY.md).

**Discrepancia para el grupo:** la tabla original de aproximación a 500 del documento de límites usa una pendiente cercana a 0,8; con la función confirmada R′(500) = 1,6. ServerLab muestra los valores calculados. El documento no se editó.

## Validación

| Comprobación                                  | Resultado                                                                         |
| --------------------------------------------- | --------------------------------------------------------------------------------- |
| `npm ci`, `typecheck`, `lint`, `format:check` | Correctos                                                                         |
| `test:run`                                    | 3 392 aprobadas en 22 archivos (M10: 625; el aumento incluye las 1 000 fronteras) |
| `build`                                       | Correcto; persiste el aviso conocido de un fragmento mayor de 500 kB              |
| `test:e2e` Chromium 159.0.8154.6              | 28 de 28                                                                          |
| Edge 158.0.4370.45                            | 28 de 28                                                                          |
| `npm audit`                                   | 0 vulnerabilidades                                                                |
| Copia limpia con `core.autocrlf=true`         | Instalación, comprobaciones, compilación y 28 E2E correctos                       |

Playwright se ejecutó sin los bloqueos de permisos que impidieron a Astra completarlo.

## Seguridad y privacidad

- `public/_headers`, dependencias y arquitectura estática sin cambios; las exportaciones funcionan bajo la política en las pruebas.
- `tmp/` y `ServerLab-M11-Astra-Handoff.zip` contienen material de trabajo, incluido el documento del grupo con nombres de integrantes. Git los ignora y no están en el commit.
- En los archivos preparados no se encontraron nombres de integrantes, correo, rutas del equipo ni el enlace del documento.
- Siguen pendientes las decisiones de [PRE-PUSH-REVIEW.md](PRE-PUSH-REVIEW.md).

## Evidencias

Capturas, archivos exportados, registros y coherencia en `docs/evidence/M11/`. Las 131 evidencias de M01–M09 conservan sus huellas y las de M10 no cambiaron. `.gitattributes` conserva los bytes de las muestras de M11.

## Limitaciones

- Falta la aprobación final del modelo por el grupo.
- `docs/academic-delivery/` es del modelo anterior; su selección y regeneración quedan pendientes.
- Firefox, WebKit, dispositivos físicos y producción sin probar.
- La minigráfica de R′ del Dashboard usa escala lineal en 0–999: casi todo el tramo se ve plano. No se cambió su diseño.
- La fórmula general de la frontera en Optimización usa los símbolos C y k sin definirlos junto a ella.
- La versión sigue en `1.0.0-rc.1`; el pie no distingue esta compilación de la de M10, aunque sí el identificador del modelo.

## Git and Version Control

| Dato         | Valor                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------- |
| Hash         | Se obtiene con `git log -1 --grep "(M11)" --format=%H`; un commit no puede contener el suyo   |
| Título       | `feat(math): align ServerLab with Group 4 academic model (M11)`                               |
| Resumen      | Modelo del Grupo #4, tres flujos, continuidad, 20 figuras, pruebas, documentación y evidencia |
| Archivos     | 145                                                                                           |
| Rama         | `main`                                                                                        |
| Working tree | Limpio tras el commit; los materiales ignorados permanecen en disco                           |
| Push         | No realizado; `origin/main` permanece en `5e345b7`                                            |
| Despliegue   | Ninguno. Sin merge, etiquetas ni operaciones destructivas                                     |
