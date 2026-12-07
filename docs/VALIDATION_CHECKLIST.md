# Checklist de validación — Anclora Identity SSO (2026-12-07)

> Se sobrescribe en cada entrega; el historial queda en Git.

**Repositorio:** anclora-energyscan · **Rama:** development
**Datos:** solo identidades QA dedicadas (`qa.energyscan*@anclora.local`). Sin migraciones.

## 1. Qué cambia
- Acceso directo con Anclora Identity (D-2026-0067), vinculación explícita en Configuración y cierre de sesión central.
- Pantalla de acceso y registro alineada con el contrato (7 idiomas, claro/oscuro, móvil).

## 2. Ya comprobado por el agente (local, base declarada en el contrato)
| Comprobación | Resultado |
| --- | --- |
| tsc, lint, Jest | PASS (85 suites, 589 tests) |
| E2E contra Identity local: rechazo por email, vinculación, login, logout, identidad nueva, alta local | PASS |
| Visual: 1366×768, 390 y 320 px, claro/oscuro, 7 idiomas | PASS |
| Producción (energyscan.anclora.com, a477b46): E2E 13/13 y matriz visual | PASS |

## 3. NOT_RUN
Google/GitHub (no cambia su flujo), pagos Stripe (sin cambios).

## 4. Para Toni
Sin pasos manuales. Bloqueante: no.
