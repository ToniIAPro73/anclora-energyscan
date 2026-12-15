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
- No se modificaron cuentas existentes, sus datos, roles, permisos ni esquema. Se creó una identidad QA persistente para probar alta, verificación y recuperación.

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
| QA Identity en producción (A/B, sesiones separadas, roles y logout RP) | PASS — 9 comprobaciones |
| Alta directa, verificación por correo, recuperación, confirmación y nuevo acceso local | PASS — cuenta QA persistente, sin valoraciones ni adjuntos |
| No precarga y opciones de acceso en producción | PASS — Identity sin campos locales; acceso local con 2 campos vacíos, alta con 4, recuperación con 1; `/signup` devuelve HTTP 307 al alta local |
| Cambio de identidad en el mismo navegador (A logout → B login → logout) | PASS — 4 comprobaciones previas; el código de sesión no cambió |
| Vinculación/desvinculación con Identity libre | PENDIENTE — no se reutilizó `qa.energyscan.sso`: el registro QA ya está vinculado a otra cuenta EnergyScan y solo admite Identity; reasignarlo rompería esa asociación |

## Pendiente para la validación personal

- No se modificaron cuentas existentes ni sus vínculos; la cuenta personal no se utilizó. La cuenta local QA recién creada queda persistente para futuras comprobaciones.
- Pendiente para cierre: validar personalmente el acceso y, si se quiere probar vínculo/desvínculo automatizado, disponer de una identidad QA EnergyScan dedicada que esté libre para enlazar. En producción, acceder desde `https://energyscan.anclora.com/auth`; EnergyScan conserva registro abierto y no solicita aprobación de Command Center.
