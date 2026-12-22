<img src="icons/logo.svg" width="140" alt="Escudo de la Academia de las Estrellas">

# La Academia de las Estrellas

Juego de aventuras ilustrado con puzles, dragones y magia. Funciona en el navegador del móvil, la tablet y el ordenador, sin instalar nada.

**Jugar:** https://the-spektre.github.io/academia-estrellas/

## Tu partida

- El progreso se guarda solo en el navegador de cada persona. No hace falta crear una cuenta.
- Para seguir en otro dispositivo, abre el **Mapa de aventuras**, pulsa **Copiar código de guardado** y pégalo en el otro con **Cargar código**.
- Si borras los datos del navegador o juegas en modo incógnito, la partida se pierde. Guarda antes tu código.

## Para modificarlo

El código está en `src/`. Los dibujos se generan con los programas de `art/`: los fondos quedan en `img/` y los personajes, animales y objetos en `assets/`. Después de un cambio:

```
npm install
npm run build
```

Eso vuelve a generar `game.js`, el archivo que carga `index.html`. Con `npm run build:prueba` sale una versión para revisar, con todos los niveles abiertos y un botón «Saltar»; no la subas.

Las siluetas del mapa de continentes salen de [Natural Earth](https://www.naturalearthdata.com/), de dominio público.

## App de Android

La carpeta `android/` convierte esta misma web en una app para Google Play. El juego va dentro de la app, no usa internet y no pide permisos.

```
cd android
CLAVES_JUEGO=/ruta/keystore.properties ./gradlew bundleRelease
```

Antes de cada versión nueva, sube en uno `versionCode` en `android/app/build.gradle`. La clave de firma no está en este repositorio.
