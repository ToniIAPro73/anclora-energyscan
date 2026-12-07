# Checklist de validación — Verificación de email y privilegios (2026-12-07)

> Se sobrescribe en cada entrega; el historial queda en Git.

**Repositorio:** anclora-energyscan · **Rama:** development
**Datos:** solo cuentas QA dedicadas. Auditoría previa de cuentas privilegiadas en solo lectura. Sin migraciones.

## 1. Qué cambia
- Verificación de email; admin, proveedor y profesional exigen email verificado.
- La recuperación de contraseña envía por Resend (antes dependía de un webhook sin configurar).

## 2. Ya comprobado por el agente
| Comprobación | Resultado |
| --- | --- |
| tsc, lint, Jest (594), build | PASS |
| E2E local, incluido administrador simulado con cuenta QA | PASS (13/13) |
| Producción (5980963): verificación y recuperación 10/10, Identity 12/12, correos `delivered` en Resend | PASS |

## 3. NOT_RUN
Pagos Stripe y flujo real de Google/GitHub (sin cambios en ellos).

## 4. Para Toni
El administrador debe entrar, pulsar «Verificar» en el aviso, confirmar desde el correo y volver a entrar.
