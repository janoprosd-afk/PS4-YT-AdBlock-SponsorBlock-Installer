# Prototipo experimental: encuadres para YouTube PS4

**Estado: prototipo sin integrar; no es un instalador ni un PKG.**

Este directorio conserva una prueba de concepto para cuatro presets de encuadre:
- Original
- 16:9
- 2.40:1
- Panorámico

## Límites actuales

- El script presupone que el contexto JavaScript de YouTube Cobalt expone un elemento HTML `video` accesible.
- Si Cobalt usa una superficie de reproducción nativa o no expone ese elemento, el script no podrá cambiar el encuadre.
- Los controles se crean como botones HTML; su navegación con DualShock 4 y el mando a distancia no está probada.
- El prototipo **no está conectado** a `yt_adblock.prx`, al inyector de JavaScript ni al proceso de compilación del instalador.
- No se ha probado en una PS4 y no debe describirse como funcional hasta validar inyección, navegación y reproducción en el equipo.

## Avance adicional: propuesta de integración

Se añadió `yt_aspect_controls_util_cpp.patch`, una propuesta de parche para `source/util.cpp` del repositorio del plugin. Inserta el script después de la carga del payload existente, sin sustituir el código de AdBlock/SponsorBlock. El parche se conserva aquí porque el repositorio del instalador y el repositorio fuente del PRX son proyectos distintos.

La fuente del plugin ya busca `document.querySelector('video')` para SponsorBlock; eso es una señal favorable, pero no demuestra por sí solo que el elemento sea accesible en todos los estados de YouTube Cobalt v02.32. El parche aún debe aplicarse a una copia/fork del repositorio fuente, compilarse con OpenOrbis/GoldHEN SDK y probarse en la PS4. No se ha compilado ni instalado un PRX nuevo.

## Próximos pasos técnicos

1. Confirmar que el hook `HTMLScriptExecute` del plugin puede inyectar un payload adicional sin reemplazar el código existente de AdBlock/SponsorBlock.
2. Verificar qué API o superficie de vídeo expone Cobalt en YouTube v02.32, CUSA01015.
3. Integrar el prototipo de forma opt-in y con salida segura si el reproductor no es compatible.
4. Compilar el PRX y probarlo en la consola antes de preparar cualquier paquete instalable.

La copia original del PKG no se modifica con estos archivos.
