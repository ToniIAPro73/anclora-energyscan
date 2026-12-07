# Anclora Identity SSO — Spec v1

Patrón: acceso directo (D-2026-0067, `ANCLORA_IDENTITY_INTEGRATION_PATTERNS.md`).

## Criterios de aceptación

- El alta y el login propios siguen sin solicitud, invitación ni aprobación.
- «Continuar con Anclora Identity» (PKCE + state + nonce, `email_verified` obligatorio) activo solo con
  `ANCLORA_IDENTITY_ENABLED=true` y configuración completa.
- No se exige membresía en Identity. Una identidad sin cuenta previa crea una cuenta sin privilegios.
- Un email ya registrado no se vincula por coincidencia; la vinculación es explícita desde `/settings`.
- Desvincular solo si queda otro método de acceso; vincular y desvincular se auditan.
- Cerrar una sesión iniciada con Identity cierra también la de Identity.
- Se conservan IDs de usuario, roles, pagos y funcionalidades. Sin migración de base de datos.
- Acceso en 7 idiomas, tema claro/oscuro, sin desborde horizontal desde 320 px.

## Fuera de alcance

Autorregistro en Identity. La verificación de email se especifica en `../email-verification/email-verification-spec-v1.md`.
