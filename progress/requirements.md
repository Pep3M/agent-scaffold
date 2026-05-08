# {PROJECT_NAME} — Documento de Requisitos

> **Versión:** 1.0
> **Fecha:** {DATE}
> **Estado:** Borrador
> **Proyecto:** {DESCRIPCIÓN_BREVE}
> **Stack:** {STACK_TECNOLÓGICO}

---

## 1. Introducción

### 1.1 Propósito del Sistema

{Describir qué hace el sistema, para quién, y por qué existe. 2-3 párrafos.}

### 1.2 Alcance del Documento

{Qué cubre este documento: qué features, qué módulos, qué fase del proyecto.}

### 1.3 Estado actual del proyecto

| Componente | Estado |
|---|---|
| {Componente 1} | ✅ Completo |
| {Componente 2} | ⚠️ Parcial |
| {Componente 3} | ❌ No existe |

---

## 2. Requisitos Funcionales

---

### RF-01: {NOMBRE_DEL_FEATURE}

> **Prioridad:** CRÍTICO / ALTO / MEDIO / BAJO
> **Directorio objetivo:** `{ruta/del/codigo}`
> **Descripción general:** {Descripción de una línea}

---

#### RF-01.1 — {SUBTÍTULO}

| Campo | Descripción |
|---|---|
| **ID** | RF-01.1 |
| **Título** | {Título descriptivo} |
| **Archivo objetivo** | `{ruta/archivo.ts}` |
| **Descripción** | {Descripción detallada de lo que hace} |
| **Entrada** | {Qué recibe — parámetros, request body, etc.} |
| **Salida** | {Qué retorna} |
| **Criterios de aceptación** | • {Criterio 1} • {Criterio 2} • {Criterio 3} |
| **Dependencias** | {Qué otros módulos/RFs necesita} |

---

## 3. Requisitos No Funcionales

---

### RNF-01: {NOMBRE}

| Campo | Descripción |
|---|---|
| **Descripción** | {Descripción del requisito no funcional} |
| **Requisitos específicos** | • {Métrica o restricción} • {Otra métrica} |
| **Validación** | {Cómo se verifica que se cumple} |

---

## 4. Priorización

### Matriz de prioridad

| Prioridad | Requisitos | Justificación |
|---|---|---|
| **CRÍTICO** | RF-01 | {Por qué es crítico} |
| **ALTO** | RF-02 | {Por qué es alto} |
| **MEDIO** | RF-03 | {Por qué es medio} |
| **BAJO** | RF-04 | {Por qué es bajo} |

### Orden de implementación recomendado

```
Fase 1 (CRÍTICO): RF-01
Fase 2 (ALTO):    RF-02
Fase 3 (MEDIO):   RF-03
Fase 4 (BAJO):    RF-04
```

---

## 5. Dependencias entre módulos

### Grafo de dependencias

```
Módulo A ──→ Módulo B ──→ Módulo C
```

### Tabla de dependencias detallada

| Requisito | Depende de | Tipo |
|---|---|---|
| RF-01.1 | _(ninguno)_ | Independiente |
| RF-01.2 | RF-01.1, {Librería X} | Dependiente |

---

## 6. Glosario

| Término | Definición |
|---|---|
| **{Término 1}** | {Definición} |
| **{Término 2}** | {Definición} |

---

## 7. Control de cambios

| Versión | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0 | {DATE} | {AUTHOR} | Versión inicial |

---

> **Próximo paso:** Iniciar fase de diseño para RF-01.
