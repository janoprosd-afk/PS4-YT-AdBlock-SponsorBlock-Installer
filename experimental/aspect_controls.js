/* Experimental aspect controls for YouTube PS4 Cobalt.
 * Standalone prototype only. It is not wired into the PRX injector or PKG.
 * It fails closed when Cobalt does not expose an HTMLVideoElement.
 */
(function () {
  'use strict';
  if (window.__PS4YT_ASPECT_CONTROLS__) return;
  window.__PS4YT_ASPECT_CONTROLS__ = true;

  var PRESETS = [
    { id: 'original', label: 'Original', ratio: null, fit: 'contain', scale: 1.00 },
    { id: '16:9', label: '16:9', ratio: 16 / 9, fit: 'contain', scale: 1.00 },
    { id: '2.40:1', label: '2.40:1', ratio: 2.40, fit: 'cover', scale: 1.00 },
    { id: 'panoramic', label: 'Panorámico', ratio: 2.76, fit: 'cover', scale: 1.04 }
  ];
  var selected = 0;
  var target = null;
  var panel = null;

  function findVideo() {
    try { return document.querySelector('video'); } catch (_) { return null; }
  }

  function restoreVideo() {
    if (!target || !target.__ps4ytAspectOriginal) return;
    var original = target.__ps4ytAspectOriginal;
    target.style.objectFit = original.objectFit;
    target.style.aspectRatio = original.aspectRatio;
    target.style.transform = original.transform;
    target.style.transformOrigin = original.transformOrigin;
    target.style.maxWidth = original.maxWidth;
    target.style.maxHeight = original.maxHeight;
  }

  function attachVideo(video) {
    if (!video || video === target) return;
    restoreVideo();
    target = video;
    target.__ps4ytAspectOriginal = {
      objectFit: video.style.objectFit,
      aspectRatio: video.style.aspectRatio,
      transform: video.style.transform,
      transformOrigin: video.style.transformOrigin,
      maxWidth: video.style.maxWidth,
      maxHeight: video.style.maxHeight
    };
    applyPreset();
  }

  function applyPreset() {
    var video = findVideo();
    if (video && video !== target) attachVideo(video);
    if (!target) return;
    var p = PRESETS[selected];
    target.style.objectFit = p.fit;
    target.style.transformOrigin = 'center center';
    target.style.transform = p.scale === 1 ? '' : 'scale(' + p.scale + ')';
    // Avoid forcing width/height because Cobalt may own the player layout.
    target.style.maxWidth = '100%';
    target.style.maxHeight = '100%';
    target.style.aspectRatio = p.ratio ? String(p.ratio) : '';
    if (panel) {
      var buttons = panel.querySelectorAll('button[data-preset]');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute('aria-pressed', String(i === selected));
        buttons[i].style.opacity = i === selected ? '1' : '0.72';
      }
    }
  }

  function makePanel() {
    if (panel || !document.body) return;
    panel = document.createElement('div');
    panel.id = 'ps4yt-aspect-controls';
    panel.style.cssText = 'position:fixed;left:50%;bottom:5%;transform:translateX(-50%);z-index:2147483647;display:flex;gap:8px;padding:10px;background:rgba(12,12,12,.92);border:1px solid rgba(255,255,255,.4);border-radius:10px;font:18px Arial,sans-serif;color:#fff;';
    for (var i = 0; i < PRESETS.length; i++) {
      (function (index) {
        var button = document.createElement('button');
        button.type = 'button';
        button.textContent = PRESETS[index].label;
        button.setAttribute('data-preset', PRESETS[index].id);
        button.setAttribute('aria-pressed', String(index === selected));
        button.style.cssText = 'font:inherit;color:#fff;background:#292929;border:1px solid #aaa;border-radius:6px;padding:9px 13px;min-width:80px;';
        button.addEventListener('click', function (event) {
          if (event) { event.preventDefault(); event.stopPropagation(); }
          selected = index;
          applyPreset();
        }, false);
        panel.appendChild(button);
      })(i);
    }
    document.body.appendChild(panel);
  }

  function init() {
    makePanel();
    attachVideo(findVideo());
    if (!target && panel) {
      panel.title = 'Cobalt no expone un elemento video accesible; el encuadre no se ha aplicado.';
    }
  }

  try {
    if (window.MutationObserver && document.documentElement) {
      var observer = new MutationObserver(function () {
        if (!panel || !document.body || !document.body.contains(panel)) makePanel();
        var video = findVideo();
        if (video && video !== target) attachVideo(video);
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
  } catch (_) {}

  try { window.addEventListener('resize', applyPreset, false); } catch (_) {}
  try { window.addEventListener('hashchange', function () { target = null; init(); }, false); } catch (_) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
