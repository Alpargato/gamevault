# GameVault

Biblioteca de juegos en el navegador. Reúne **Steam**, **Epic Games** y **GOG**: horas, logros, gráficas y una tarjeta para compartir.

Los datos se quedan en IndexedDB de este navegador. No hay cuenta de Raw Proyect.

## Dónde usarlo

- Usarla: [https://rawproyect.xyz/gamevault](https://rawproyect.xyz/gamevault)
- Ficha del proyecto: [https://rawproyect.xyz/proyectos/gamevault](https://rawproyect.xyz/proyectos/gamevault)
- Portfolio: [https://rawproyect.xyz](https://rawproyect.xyz)

## Qué incluye

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La herramienta completa. |
| `gamevault-logo.png` | Logo de la aplicación. |
| `netlify.toml` y `_redirects` | Publicación estática de esta carpeta. |
| `README.md` | Esta explicación. |

## Cómo se usa

1. Abre [rawproyect.xyz/gamevault](https://rawproyect.xyz/gamevault).
2. En **Importar**, conecta Steam, Epic Games o GOG. Cada botón abre la biblioteca o la descarga de datos de esa tienda.
3. Suelta el JSON o CSV en el importador, o registra un juego a mano.
4. Revisa horas, logros y la tarjeta PNG.

## Publicar cambios en GitHub

En este equipo, `Subir-GitHub.bat` (no se sube al repositorio) envía la carpeta a [github.com/Alpargato/gamevault](https://github.com/Alpargato/gamevault).

Edita `index.html`. El archivo `gamevault_tracker_multiplataforma-v2.html` es una copia local y no entra en el repositorio.

Hace falta Git, y GitHub CLI (`gh`) con sesión iniciada si el repositorio todavía no existe.
