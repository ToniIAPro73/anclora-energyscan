# Checklist de validación — acceso abierto e integración Identity

**Repositorio:** anclora-energyscan · **Rama:** development · **Migraciones:** ninguna.

## Causa reproducida

- En producción, `GET /signup` devolvía 404; `GET /auth?mode=signup` devolvía 200. Identity enlazaba al primer destino para crear una cuenta EnergyScan.
- Con Identity activo, la pantalla principal no exponía el alta local ni la recuperación de contraseña EnergyScan; solo enlazaba a la recuperación de contraseña de Identity.
- La pantalla Identity tampoco daba una entrada visible al inicio de sesión con contraseña de EnergyScan; además, `reset=success` se ignoraba y el usuario volvía sin confirmación al acceso Identity.
- La vinculación desde Settings no enviaba `prompt=login`, por lo que una sesión Identity anterior podía seleccionar el sujeto sin reautenticación explícita.

## Cambios

- `/signup` redirige al formulario local existente y verificado por correo.
- La pantalla principal ofrece el alta abierta y distingue recuperación EnergyScan de recuperación Identity.
- La pantalla Identity ofrece acceso local por contraseña; el restablecimiento local abre ese formulario con confirmación traducida.
- La vinculación explícita solicita autenticación Identity reciente. Inicio de sesión normal conserva su comportamiento.
- No se modificaron cuentas, datos, roles, permisos ni esquema.

## Evidencia

| Comprobación | Resultado |
| --- | --- |
| Lint | PASS |
| TypeScript | PASS |
| Jest completo | PASS — 90 suites / 620 pruebas |
| Build Next.js | PASS |
| Calidad de copy en 7 idiomas | PASS — 0 términos prohibidos |
| Matriz visual local (acceso, contraseña local, alta y recuperación; 7 idiomas × 2 temas × escritorio/móvil) | PASS — 112 estados, campos vacíos, sin desbordamientos ni controles fuera de pantalla |
| Confirmación `reset=success` (móvil, francés, tema claro) | PASS — aviso visible, campos vacíos y formulario local de contraseña |
| Producción desplegada anterior | PASS — SHA `4dfc1fb2bf4af552ecc37322a3ce25f42494d502` activo en `development`, `staging`, `production` y `main`; Vercel `READY` |
| Producción `/signup` anterior | PASS — redirige con HTTP 307 al formulario local `/auth?mode=signup` |
| No precarga en producción anterior | PASS — acceso sin campos, alta con 4 campos vacíos, recuperación local con 1 campo vacío; sin texto de cuentas QA |
| QA Identity en producción anterior (A/B, sesiones separadas, roles y logout RP) | PASS — 9 comprobaciones |
| Cambio de identidad en el mismo navegador anterior (A logout → B login → logout) | PASS — 4 comprobaciones |
| Solicitud de recuperación | PASS — aceptación de solicitud en producción anterior; aún sin consumir enlace ni cambiar contraseña |

## Pendiente para la validación personal

- Pendiente tras promover esta corrección: repetir en producción la matriz de acceso/no precarga y completar con identidades QA persistentes alta, verificación, recuperación, enlace/desenlace y cambio de identidad.
- Pendiente para cierre: validación personal del recorrido en `https://energyscan.anclora.com/auth` y confirmación de formularios en producción.
