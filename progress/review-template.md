# QA Review — {RF-XX}: {Nombre del Feature}

> **Feature:** {RF-XX}
> **Fecha:** {DATE}
> **Revisor:** @qa-tester
> **Veredicto:** `APPROVED` / `CHANGES_REQUESTED` / `REJECTED`

---

## 1. Resumen

{Resumen de la revisión: qué se revisó, qué se encontró, veredicto preliminar.}

**Resultados generales:**
- Tests: {N}/{N} pass
- Build: OK / Falló
- TypeScript: {N} errores (nuevos / pre-existentes)
- Cobertura: {X}% en archivos nuevos

---

## 2. Resultados de tests y build

### Tests ejecutados

```
{N} pass
{N} fail
{N} expect() calls
```

### Cobertura

| Archivo | % Funcs | % Lines | Cubierto |
|---------|---------|---------|----------|
| `ruta/archivo.ts` | {N}% | {N}% | ✅ / ❌ |

### Build

```
✓ Compiled successfully / ✗ Failed
```

---

## 3. Revisión de archivos

### 3.1 `ruta/archivo-1.ts` ⭐ {EXCELENTE / BUENO / REGULAR / DEFICIENTE}

| Aspecto | Evaluación |
|---------|-----------|
| Tipado | ✅ / ⚠️ / ❌ {notas} |
| Error handling | ✅ / ⚠️ / ❌ {notas} |
| Consistencia | ✅ / ⚠️ / ❌ {notas} |

**Hallazgos:**
- {Hallazgo 1}
- {Hallazgo 2}

### 3.2 `ruta/archivo-2.ts`

{...mismo formato...}

---

## 4. Cobertura de requisitos

### {RF-XX.1} — {Sub-título}

| Criterio | Estado | Notas |
|----------|--------|-------|
| {Criterio 1} | ✅ | |
| {Criterio 2} | ⚠️ | {Nota sobre la desviación} |
| {Criterio 3} | ❌ | {Por qué no se cumple} |

---

## 5. Hallazgos detallados

### 🔴 CRITICAL

#### {C-01}: {Título del hallazgo}

**Archivo:** `ruta/archivo.ts`, línea {N}
**Severidad:** CRITICAL

**Problema:** {Descripción detallada del bug.}

**Impacto:** {Qué consecuencias tiene.}

**Sugerencia:**
```typescript
// Código sugerido para la corrección
```

---

### 🔶 HIGH

#### {H-01}: {Título}

{Mismo formato que CRITICAL}

---

### 🟡 MEDIUM

#### {M-01}: {Título}

{Mismo formato}

---

### 🟢 LOW / SUGGESTION

#### {S-01}: {Título}

{Mismo formato}

---

## 6. Tabla resumen de hallazgos

| ID | Archivo | Línea | Severidad | Descripción |
|----|---------|-------|-----------|-------------|
| C-01 | `archivo.ts` | 42 | **CRITICAL** | {Descripción breve} |
| H-01 | `archivo.ts` | 100 | **HIGH** | {Descripción breve} |
| M-01 | `archivo.ts` | 15 | **MEDIUM** | {Descripción breve} |
| S-01 | `archivo.ts` | 200 | **LOW** | {Descripción breve} |

---

## 7. Checklist de calidad de código

| Ítem | Estado |
|------|--------|
| Sin `any` types innecesarios | ✅ / ⚠️ / ❌ |
| Sin `console.log` de debug | ✅ / ⚠️ / ❌ |
| Sin TODOs sin resolver | ✅ / ⚠️ / ❌ |
| Sin secretos/credenciales en código | ✅ / ⚠️ / ❌ |
| Error handling apropiado | ✅ / ⚠️ / ❌ |
| Validación de sesión en rutas protegidas | ✅ / ⚠️ / ❌ |
| Convenciones de nomenclatura consistentes | ✅ / ⚠️ / ❌ |
| Sin dependencias nuevas innecesarias | ✅ / ⚠️ / ❌ |
| TypeScript tipado correcto | ✅ / ⚠️ / ❌ |

---

## 8. Recomendaciones

### Correcciones obligatorias (previo a aprobación)

1. **{ID}:** {Acción requerida}
2. **{ID}:** {Acción requerida}

### Altamente recomendado (próximo sprint)

3. **{ID}:** {Acción sugerida}

### Sugerencias para mejora continua

4. {Sugerencia}

---

## 9. Veredicto final

```
╔══════════════════════════════════════════════════════════╗
║                    {VEREDICTO}                           ║
╠══════════════════════════════════════════════════════════╣
║ {Justificación del veredicto}                            ║
╚══════════════════════════════════════════════════════════╝
```

---

*Reporte generado por @qa-tester el {DATE}*
