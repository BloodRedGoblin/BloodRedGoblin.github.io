import { getCharacterAvatarPath, getRawCharacterFallbackPath } from "../config.js?v=14";

const avatarCache = new Map();

// Portrait crop inside full character-screen screenshots (roughly upper-middle face/head area)
const DEFAULT_CROP = { x: 0.25, y: 0.22, w: 0.22, h: 0.24 };

export function getAvatar(name, onLoad) {
  if (avatarCache.has(name)) return avatarCache.get(name);
  const entry = { img: new Image(), loaded: false, isRaw: false };
  const primary = getCharacterAvatarPath(name);
  const fallback = getRawCharacterFallbackPath(name);

  entry.img.onload = () => {
    entry.loaded = true;
    onLoad?.();
  };
  entry.img.onerror = () => {
    if (!entry.img.dataset.fallbackTried) {
      entry.img.dataset.fallbackTried = "1";
      entry.isRaw = true;
      entry.img.src = fallback;
    } else {
      entry.loaded = false;
    }
  };
  entry.img.src = primary;
  avatarCache.set(name, entry);
  return entry;
}

export function drawAvatarOnCanvas(ctx, name, cx, cy, radius, onLoad) {
  const entry = getAvatar(name, onLoad);
  const img = entry.img;
  if (!entry.loaded || !img.naturalWidth || !img.naturalHeight) return false;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  if (entry.isRaw) {
    const sw = img.naturalWidth * DEFAULT_CROP.w;
    const sh = img.naturalHeight * DEFAULT_CROP.h;
    const sx = img.naturalWidth * DEFAULT_CROP.x;
    const sy = img.naturalHeight * DEFAULT_CROP.y;
    ctx.drawImage(img, sx, sy, sw, sh, cx - radius, cy - radius, radius * 2, radius * 2);
  } else {
    // Tighter zoom into the portrait/head region even if pre-cropped assets still include borders
    const zoom = 0.68;
    const sw = img.naturalWidth * zoom;
    const sh = img.naturalHeight * zoom;
    const sx = (img.naturalWidth - sw) * 0.5;
    const sy = (img.naturalHeight - sh) * 0.28;
    ctx.drawImage(img, sx, sy, sw, sh, cx - radius, cy - radius, radius * 2, radius * 2);
  }

  ctx.restore();
  return true;
}

export function buildAvatarImgHtml(name, borderColor) {
  const primary = getCharacterAvatarPath(name);
  const fallback = getRawCharacterFallbackPath(name);
  return `<span class="quad-avatar" style="border-color:${borderColor};"><img src="${primary}" data-raw="${fallback}" alt="${name}" /></span>`;
}

export function attachAvatarFallbacks(container) {
  if (!container) return;
  container.querySelectorAll("img[data-raw]").forEach((img) => {
    const applyCroppedFallback = () => {
      if (img.dataset.croppedApplied) return;
      img.dataset.croppedApplied = "1";
      img.classList.add("quad-avatar-raw-crop");
    };

    img.addEventListener("load", () => {
      if (img.naturalWidth && img.naturalHeight && img.naturalWidth / img.naturalHeight > 1.35) {
        applyCroppedFallback();
      }
    });

    img.addEventListener("error", () => {
      if (!img.dataset.fallbackTried) {
        img.dataset.fallbackTried = "1";
        applyCroppedFallback();
        img.src = img.dataset.raw;
      } else {
        img.style.display = "none";
      }
    });
  });
}
