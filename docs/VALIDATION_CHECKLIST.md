# Checklist de validación — Precio de Budget Review y errores de hidratación (2026-12-08)

> Se sobrescribe en cada entrega; el historial queda en Git.

**Repositorio:** anclora-energyscan · **Rama:** development · Sin cambios de datos ni migraciones.

## 1. Qué cambia
- Budget Review a 19,90 € en todas las pantallas y en el cobro, con un único origen del precio.
- Ajustes, precios y perfil se pintan igual en servidor y navegador.

## 2. Ya comprobado por el agente
| Comprobación | Resultado |
| --- | --- |
| tsc, lint, Jest (596), build | PASS |
| Hidratación: 168 páginas (anónimo, usuario, admin), servidor UTC y navegador Madrid | PASS |
| Precios visibles en portada y precios (es, en) | PASS |

## 3. NOT_RUN
Pago real con tarjeta. La clave de Stripe en producción es de pruebas (live=false).

## 4. Para Toni
Comprobar que Budget Review muestra 19,90 € y que Ajustes carga sin parpadeos.
