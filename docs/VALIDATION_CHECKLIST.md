# Checklist de validación — acceso Identity y preferencias de login (2026-12-08)

> Se sobrescribe en cada entrega; el historial queda en Git.

**Repositorio:** anclora-energyscan · **Rama:** development · Sin cambios de datos ni migraciones.

## 1. Qué cambia
- Con Identity activo, el login presenta la entrada principal de Identity y mantiene recuperación, alta local y vinculación según su política.
- En acceso, el idioma es un botón de icono único que cicla los idiomas activos; el tema conserva su control de icono único.

## 2. Ya comprobado por el agente
| Comprobación | Resultado |
| --- | --- |
| Lint, typecheck, Jest (87 suites / 596 tests), build | PASS |
| Revisión visual local de acceso Identity en escritorio y móvil | PASS |
| Botón Identity y controles de preferencias accesibles en estado integrado | PASS |
| `git diff --check` | PASS |

## 3. NOT_RUN
- Inicio OIDC autenticado contra proveedor externo: el entorno local no tiene configuración Identity; el QA visual no envía credenciales.
- Prueba con correo de verificación o recuperación: no aplica a este cambio de interfaz.
