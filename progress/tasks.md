# Task Tracker

> Lista de features/tareas con su estado actual, responsable asignado, y fase del flujo de trabajo.

| ID | Feature | Estado | Arquitecto | Developer | QA | Diseño | Implementación | Review |
|----|---------|--------|------------|-----------|-----|--------|---------------|--------|
| RF-01 | {Nombre del feature 1} | backlog | — | — | — | — | — | — |
| RF-02 | {Nombre del feature 2} | backlog | — | — | — | — | — | — |

---

## Estados posibles

- **backlog** — Definida pero no planificada
- **designing** — Arquitecto diseñando la solución
- **planned** — Diseño completado, lista para implementar
- **implementing** — Developer trabajando en la implementación
- **testing** — QA verificando la implementación
- **done** — Feature completada y verificada

## Flujo de trabajo

```
backlog → designing → planned → implementing → testing → done
                           ↑                     │
                           └─────────────────────┘ (cambios solicitados por QA)
```

## Documentos asociados

Cada feature genera documentos de trazabilidad en `progress/`:
- `design-{feature}.md` — Diseño de arquitectura
- `impl-{feature}.md` — Reporte de implementación
- `review-{feature}.md` — Resultado de la revisión de QA

---

## {RF-01}: {Nombre del Feature}

| Sub-RF | Título | Archivos | Dependencias |
|--------|--------|----------|-------------|
| RF-01.1 | {Sub-título} | `ruta/archivo.ts` | {Dependencias} |
| RF-01.2 | {Sub-título} | `ruta/archivo.ts` | {Dependencias} |
