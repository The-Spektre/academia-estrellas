<img src="icons/logo.svg" width="140" alt="Escudo de la Academia de las Estrellas">

# La Academia de las Estrellas

Juego de aventuras ilustrado con puzles, dragones y magia. Funciona en el navegador del móvil, la tablet y el ordenador, sin instalar nada.

**Jugar:** https://the-spektre.github.io/academia-estrellas/

## Tu partida

- El progreso se guarda solo en el navegador de cada persona. No hace falta crear una cuenta.
- Para seguir en otro dispositivo, abre el **Mapa de aventuras**, pulsa **Copiar código de guardado** y pégalo en el otro con **Cargar código**.
- Si borras los datos del navegador o juegas en modo incógnito, la partida se pierde. Guarda antes tu código.

## Para modificarlo

El código está en `src/` y los dibujos en `art/`. Después de un cambio:

```
npm install
npm run build
```

Eso vuelve a generar `game.js`, el archivo que carga `index.html`.
