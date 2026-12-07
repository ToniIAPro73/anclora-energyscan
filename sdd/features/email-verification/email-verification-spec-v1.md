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
