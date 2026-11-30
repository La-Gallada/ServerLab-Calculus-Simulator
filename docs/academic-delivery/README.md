# Material académico del Grupo #4 (modelo M11)

Desarrollado por el Grupo #4. Proyecto de Investigación de Cálculo I. Ingeniería en Sistemas. Universidad Latina de Costa Rica. III Cuatrimestre, 2026. Proyecto estudiantil: no es un producto oficial de la universidad.

[Índice de figuras](INDICE-FIGURAS.md) · [selección recomendada](SELECCION-RECOMENDADA.md) · [manifiesto](MANIFIESTO.md)

![Código QR del simulador](qr/serverlab-sitio-qr.png)

## Estado

**Aprobación académica pendiente** hasta que el grupo confirme el modelo. Los resultados provienen de un modelo hipotético; no son mediciones de un servidor real.

## Modelo

- R(n) = 100 + 400n/(1000 − n), con 0 ≤ n < 1000 (ms); operación con enteros de 0 a 999.
- T_entrada(t) = 1 + 0,02t; T_salida(t) = 4 + 0,10t; T(t) = 5 + 0,12t (MB/s), con 0 ≤ t ≤ 60.
- En [0, 60]: 96 MB recibidos, 420 MB enviados y 516 MB totales.
- Con 500 ms, el máximo es 500 usuarios.

El paquete completo con capturas se genera como `ServerLab-Grupo4-Paquete-Academico-M11-Final.zip` y no se versiona.

## Revisar antes de entregar

1. **Confirmar el modelo** con el grupo.
2. **Tabla de límites del documento:** cerca de n = 500 usa una pendiente cercana a 0,8; con la función confirmada R′(500) = 1,6. Usar R(499) ≈ 498,403194 ms y R(501) ≈ 501,603206 ms.
3. **Publicación:** estas figuras corresponden a la versión corregida M11.1. Hasta que se publique, el sitio <https://serverlab-calculus-simulator.pages.dev/> muestra las gráficas anteriores.
4. En Optimización, la fórmula general de la pantalla usa C y k sin definirlos al lado: C = 1000 y k = 400.
