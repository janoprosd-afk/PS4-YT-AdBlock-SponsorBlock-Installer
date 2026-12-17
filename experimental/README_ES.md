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

## Próximos pasos técnicos

1. Confirmar que el hook `HTMLScriptExecute` del plugin puede inyectar un payload adicional sin reemplazar el código existente de AdBlock/SponsorBlock.
2. Verificar qué API o superficie de vídeo expone Cobalt en YouTube v02.32, CUSA01015.
3. Integrar el prototipo de forma opt-in y con salida segura si el reproductor no es compatible.
4. Compilar el PRX y probarlo en la consola antes de preparar cualquier paquete instalable.

La copia original del PKG no se modifica con estos archivos.
