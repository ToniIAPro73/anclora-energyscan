# Checklist de validación — acceso abierto e integración Identity

**Repositorio:** anclora-energyscan · **Rama:** development · **Migraciones:** ninguna.

## Causa reproducida

- En producción, `GET /signup` devolvía 404; `GET /auth?mode=signup` devolvía 200. Identity enlazaba al primer destino para crear una cuenta EnergyScan.
- Con Identity activo, la pantalla principal no exponía el alta local ni la recuperación de contraseña EnergyScan; solo enlazaba a la recuperación de contraseña de Identity.
- La vinculación desde Settings no enviaba `prompt=login`, por lo que una sesión Identity anterior podía seleccionar el sujeto sin reautenticación explícita.

## Cambios

- `/signup` redirige al formulario local existente y verificado por correo.
- La pantalla principal ofrece el alta abierta y distingue recuperación EnergyScan de recuperación Identity.
- La vinculación explícita solicita autenticación Identity reciente. Inicio de sesión normal conserva su comportamiento.
- No se modificaron cuentas, datos, roles, permisos ni esquema.

## Evidencia

| Comprobación | Resultado |
| --- | --- |
| Lint | PASS |
| TypeScript | PASS |
| Jest completo | PASS — 89 suites / 610 pruebas |
| Build Next.js | PASS |
| Calidad de copy en 7 idiomas | PASS — 0 términos prohibidos |
| Matriz visual local (acceso, alta y recuperación local; 7 idiomas × 2 temas × escritorio/móvil) | PASS — 84 estados, campos vacíos, sin desbordamientos ni controles fuera de tarjeta |
| Producción desplegada | PASS — SHA `4dfc1fb2bf4af552ecc37322a3ce25f42494d502` activo en `development`, `staging`, `production` y `main`; Vercel `READY` |
| Producción `/signup` | PASS — redirige con HTTP 307 al formulario local `/auth?mode=signup` |
| No precarga en producción | PASS — acceso sin campos, alta con 4 campos vacíos, recuperación local con 1 campo vacío; sin texto de cuentas QA |
| QA Identity en producción tras el despliegue (A/B, sesiones separadas, roles y logout RP) | PASS — 9 comprobaciones |
| Cambio de identidad en el mismo navegador (A logout → B login → logout) | PASS — 4 comprobaciones |
| Solicitud de recuperación al buzón QA | PASS — la app aceptó la solicitud; no se cambió la contraseña. El conector de Gmail no encontró el mensaje del alias QA, así que no se consumió el enlace. |

## Pendiente para la validación personal

- La alta con entrega y confirmación real del correo no se completó: no se pudo leer el buzón QA desde el conector disponible.
- No se ejecutó el ciclo autenticado de vincular/desvincular sobre una cuenta QA ya vinculada; se preservó esa asociación. La protección de último método y los parámetros `prompt=login` tienen cobertura automatizada.
- Validar personalmente alta, verificación por correo, acceso local y el ciclo de vincular/desvincular con una identidad QA cuyo buzón se pueda abrir. La página ya está disponible en `https://energyscan.anclora.com/auth`; no usar la cuenta personal como identidad de prueba.
