# Checklist de validación — Diseño adaptable (2026-12-08)

> Se sobrescribe en cada entrega; el historial queda en Git.

**Repositorio:** anclora-energyscan · **Rama:** development · Sin cambios de datos ni migraciones.

## 1. Qué cambia
- El header elige la distribución que cabe (enlaces visibles, preferencias abreviadas, modo compacto o menú).
- Corregidos desbordamientos en portada, precios, formularios y páginas de administración.

## 2. Ya comprobado por el agente
| Comprobación | Resultado |
| --- | --- |
| tsc, lint, Jest (595), build | PASS |
| Auditoría local: 7 idiomas, 8 anchos (320–1920), anónimo, usuario y administrador (2352) | PASS, 0 desbordamientos |
| Capturas a 320, 768, 1024, 1265 y 1920; menú con teclado | PASS |

## 3. NOT_RUN
Dispositivos físicos, Safari/Firefox y modales o pasos intermedios del asistente.

## 4. Para Toni
Recargar https://energyscan.anclora.com en el portátil y comprobar el header.
