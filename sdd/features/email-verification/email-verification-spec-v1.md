# Verificación de email y privilegios — Spec v1

## Regla

Una dirección de email solo concede privilegios (administración, reclamar una ficha de proveedor, acceso
profesional) cuando su propiedad está probada.

## Criterios de aceptación

- El alta envía un enlace de un solo uso (24 h). Confirmarlo exige la sesión de esa misma cuenta.
- También prueban la dirección: restablecer la contraseña y Google o Identity con `email_verified` del mismo email.
- Los permisos se leen de la sesión emitida al entrar; las sesiones anteriores quedan sin privilegios.
- Sin verificar, la cuenta conserva análisis, pagos y el resto de funciones, y ve un aviso.
- Sin verificar, no puede añadir un método de acceso que no pruebe su mismo email.
- Los vínculos de proveedor existentes se conservan.
- La recuperación de contraseña envía correo real (Resend), responde igual exista o no la cuenta y el enlace
  caduca en 1 h y sirve una vez.
- Sin migración de base de datos.

## Endurecimiento (2026-12-07)

- La verificación es condición necesaria, nunca suficiente: administración exige `ADMIN_USER_IDS`, proveedor exige
  empresa aprobada y vínculo creado al registrarla o por un administrador, profesional exige solicitud aprobada.
- Restablecer la contraseña invalida las sesiones anteriores; si es la primera prueba del buzón, retira los
  métodos de acceso externos añadidos sin ella.
- Un proveedor externo nuevo no se adhiere a la cuenta con sesión salvo que pruebe el mismo email o sea la
  vinculación explícita de Identity desde una cuenta verificada.
- Acciones públicas anónimas limitadas por cliente.
