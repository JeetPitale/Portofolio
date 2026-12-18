import { THEME, applyThemeCssVars } from './themes.js';
import { CARDS_DATA } from './data.js';
import { createPuppetStage } from './scene.js';
import { createUIController } from './ui.js';

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

async function boot() {
  applyThemeCssVars(THEME);

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionQuery.matches;
  let is2DMode = false;
  let stage = null;

  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloader-fill');
  const preloaderPct = document.getElementById('preloader-pct');

  const ui = createUIController({
    initialReducedMotion: reducedMotion,
    onToggleMotion() {
      reducedMotion = !reducedMotion;
      if (stage) stage.setReducedMotion(reducedMotion);
      return reducedMotion;
    },
    onSelectCardId(cardId) {
      if (stage && !is2DMode) {
        stage.pluckAndSelect(cardId);
      } else {
        const card = CARDS_DATA.find((c) => c.id === cardId);
        if (card) ui.openPanel(card);
      }
    },
    onClosePanel() {
      if (stage) stage.releaseSelection();
    },
    onHoverFromIndex(cardId) {
      if (stage && !is2DMode) stage.setHoveredCardById(cardId);
    },
    onToggle2DMode(forceState) {
      if (!stage) return true;
      is2DMode = typeof forceState === 'boolean' ? forceState : !is2DMode;
      if (is2DMode) {
        ui.showFallback('Accessible 2D View active. Click "Return to 3D View" anytime.', true);
      } else {
        ui.hideFallback();
      }
      return is2DMode;
    },
  });

  motionQuery.addEventListener('change', (e) => {
    reducedMotion = e.matches;
    ui.syncMotionLabel(reducedMotion);
    if (stage) stage.setReducedMotion(reducedMotion);
  });

  if (!isWebGLAvailable()) {
    preloader.classList.add('hidden');
    is2DMode = true;
    ui.showFallback('WebGL is unavailable in this browser. Showing accessible 2D portfolio stage.', false);
    return;
  }

  try {
    const container = document.getElementById('stage-canvas');
    stage = await createPuppetStage({
      container,
      initialTheme: THEME,
      reducedMotion,
      onProgress(ratio) {
        const pct = Math.round(ratio * 100);
        if (preloaderFill) preloaderFill.style.width = `${pct}%`;
        if (preloaderPct) preloaderPct.textContent = `${pct}%`;
      },
      onHoverChange(info) {
        ui.updateHoverTab(info);
      },
      onSelectCard(card) {
        ui.openPanel(card);
      },
    });

    if (preloaderFill) preloaderFill.style.width = '100%';
    if (preloaderPct) preloaderPct.textContent = '100%';
    requestAnimationFrame(() => preloader.classList.add('hidden'));
  } catch (err) {
    console.error('Failed to initialize 3D puppet stage:', err);
    preloader.classList.add('hidden');
    is2DMode = true;
    const isFileProto = window.location.protocol === 'file:';
    ui.showFallback(
      isFileProto
        ? '3D model loading requires a local HTTP server (CORS blocks file://). Showing accessible 2D view.'
        : '3D rendering encountered an error. Showing accessible 2D portfolio stage.',
      false
    );
  }
}

boot();
