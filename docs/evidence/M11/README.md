# Evidencia M11 — Alineación matemática

Generada en Windows sobre la compilación local de M11, con los encabezados de `public/_headers`. No describe el sitio publicado.

| Contenido | Descripción |
| --- | --- |
| `model/` | Capturas completas de Dashboard, Límites (continuidad), Derivadas, Integrales (total, entrada, salida) y Optimización, y las cinco figuras nuevas exportadas |
| `ui/` | Selección de capturas de la suite E2E: escritorio, móvil, capacidad, verificación entera y campo ambiguo |
| `generated/` | Archivos descargados por la suite: 20 PNG y 20 fichas, y muestras SVG y CSV |
| `coherence.txt` | Motor frente a los valores de la especificación y del documento del grupo |
| `validation-summary.txt` | Códigos de salida, `npm ci`, tipos, lint, formato, pruebas unitarias y auditoría |
| `build.txt` | Compilación (sin las líneas de fuentes KaTeX) |
| `e2e-chromium.txt`, `e2e-edge.txt` | Suite E2E en ambos navegadores (Edge con configuración temporal no versionada) |

Capturas de la suite:

```powershell
npm run build; $env:EVIDENCE='M11'; npm run test:e2e; Remove-Item Env:EVIDENCE
```

Ese comando escribe todas las capturas en subcarpetas por hito dentro de `M11`; aquí se conservó una selección reorganizada. Las de `model/` y `coherence.txt` se produjeron con guiones temporales no versionados. Los registros se limpiaron de códigos de color y de la ruta local. Las evidencias M01–M10 no cambiaron.

No hay evidencia de Firefox, WebKit, dispositivos físicos ni producción.
