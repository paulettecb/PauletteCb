# Mi cielo

Astrología y tarot con Kenna, en KYN. Lectura diaria, paseo mes a mes, tarot de 78 cartas y juegos.

## Privacidad

- **La carta natal y los textos personales nunca van en este repo.** Se cargan una vez desde `mi-carta.json` y se quedan en `localStorage` de ese navegador.
- Sin telemetría, sin cookies y sin `visitas.js`, igual que Cuentas Claras.
- Quien entra sin carta solo ve la puerta y el tarot.

## Archivos

- `carta.js`: carga, valida, exporta y borra los datos personales.
- `cielo.js`: posiciones planetarias (elementos orbitales de JPL, aproximadas) y lectura del día.
- `tarot.js`: las 78 cartas y sus dibujos en SVG.
- `ano.js`: vista Mi 2027.
- `app.js`: Hoy, Tarot, Kenna, Tesoros y navegación.
- `sw.js`: funciona sin internet. Si cambias algo grande, sube el número de `V`.

## Diferencia con la versión de Claude

Aquí Kenna contesta con la lectura del día. Para platicar, `puente.js` copia el mensaje y abre Claude; ella lo pega. No hay llaves ni llamadas a ninguna API.
