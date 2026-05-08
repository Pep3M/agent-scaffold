# Diseño de Arquitectura — {RF-XX}: {Nombre del Feature}

> **Versión:** 1.0
> **Fecha:** {DATE}
> **Estado:** Borrador / Aprobado para implementación
> **Autor:** @software-architect
> **RF relacionados:** {RF-XX.1, RF-XX.2}

---

## 1. Resumen

{Descripción breve del feature y la solución propuesta. 2-3 párrafos.}

### 1.1 Archivos a crear/modificar

| Archivo | RF | Propósito |
|---|---|---|
| `ruta/archivo.ts` | RF-XX.1 | {Qué hace este archivo} |

### 1.2 Variables de entorno (si aplica)

| Variable | Default | Propósito |
|---|---|---|
| `{VAR_NAME}` | `{default}` | {Propósito} |

---

## 2. Diseño detallado

### 2.1 {Componente 1}

{Diagrama, firma de función, estructura de datos, etc.}

```typescript
// Código de ejemplo o pseudocódigo
```

### 2.2 {Componente 2}

{...}

---

## 3. Flujo completo

```
{Paso 1} → {Paso 2} → {Paso 3} → {Resultado}
```

---

## 4. {Otras secciones según el feature}

- API Design (si hay endpoints nuevos)
- UI Design (si hay componentes nuevos)
- Schema de BD (si hay modelos/tablas nuevas)
- Security considerations
- Performance considerations

---

## 5. Edge Cases & Riesgos

| Edge Case | Handling |
|---|---|
| {Caso borde 1} | {Cómo se maneja} |
| {Caso borde 2} | {Cómo se maneja} |

---

## 6. Dependencias

### Dependencias de código
- `{ruta/modulo}` — {para qué se usa}

### Dependencias de paquetes (nuevas)
- `{paquete}` — {para qué se necesita}

---

## 7. Plan de implementación

| Orden | Tarea | Tiempo estimado |
|---|---|---|
| 1 | {Tarea 1} | {X} min |
| 2 | {Tarea 2} | {Y} min |

**Tiempo total estimado:** {Z} horas

---

## 8. Criterios de aceptación

- [ ] {Criterio 1}
- [ ] {Criterio 2}
- [ ] {Criterio 3}
- [ ] Tests pasan: `bun test`
- [ ] Lint sin errores: `bun run lint`

---

## 9. Control de cambios

| Versión | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0 | {DATE} | @software-architect | Versión inicial |

---

> **Próximo paso:** @developer implementa según este diseño.
