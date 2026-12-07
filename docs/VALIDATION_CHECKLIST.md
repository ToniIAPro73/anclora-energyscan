# Checklist de validación — Autorización explícita, sesiones y abuso (2026-12-07)

> Se sobrescribe en cada entrega; el historial queda en Git.

**Repositorio:** anclora-energyscan · **Rama:** development
**Datos:** cuentas QA dedicadas; la empresa QA creada en la prueba se eliminó. Vínculos reales revisados sin cambios. Sin migraciones.

## 1. Qué cambia
- Administración por `ADMIN_USER_IDS`; proveedor requiere empresa aprobada; sin vinculación por email.
- El cambio de contraseña invalida sesiones; límites a acciones públicas.

## 2. Ya comprobado por el agente
| Comprobación | Resultado |
| --- | --- |
| tsc, lint, Jest (595), build | PASS |
| E2E local de endurecimiento | PASS (10/10) |
| E2E local de Identity, incluido «no vincular sin pedirlo» | PASS (13/13) |
| Producción (95a9969): endurecimiento 10/10, Identity 13/13 | PASS |

## 3. NOT_RUN
Pagos Stripe y flujo real de Google/GitHub.

## 4. Para Toni
Las sesiones abiertas antes del despliegue deben volver a iniciarse. El administrador debe verificar su correo.
