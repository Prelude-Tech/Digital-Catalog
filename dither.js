/**
 * 4x4 Ordered Bayer Matrix Dithering Engine
 * Converts raster & SVG catalog images into crisp 2-plate risograph canvases
 * (#183C35 Forest ink on #F2E9D5 Butter paper, with optional #F15B40 Vermilion highlights).
 */
(function () {
  const BAYER_4X4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];

  const DARK_RGB = [24, 60, 53];     // #183C35 Forest
  const LIGHT_RGB = [242, 233, 213]; // #F2E9D5 Butter
  const ACCENT_RGB = [241, 91, 64];  // #F15B40 Vermilion

  window.renderDitheredPlate = function renderDitheredPlate(imgEl, canvasEl, useAccent = false) {
    if (!imgEl || !canvasEl || !imgEl.complete || imgEl.naturalWidth === 0) return;

    // Render at crisp editorial resolution (fast, <10ms per card)
    const targetW = 320;
    const targetH = Math.max(180, Math.round((imgEl.naturalHeight / imgEl.naturalWidth) * targetW));
    canvasEl.width = targetW;
    canvasEl.height = targetH;

    const ctx = canvasEl.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.drawImage(imgEl, 0, 0, targetW, targetH);
    let imageData;
    try {
      imageData = ctx.getImageData(0, 0, targetW, targetH);
    } catch {
      return;
    }

    const data = imageData.data;
    for (let y = 0; y < targetH; y++) {
      const rowOffset = y * targetW;
      const bayerRow = BAYER_4X4[y & 3];
      for (let x = 0; x < targetW; x++) {
        const idx = (rowOffset + x) * 4;
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        const threshold = ((bayerRow[x & 3] + 0.5) / 16) * 255;

        const isDark = lum < threshold;
        let rgb = isDark ? DARK_RGB : LIGHT_RGB;
        if (useAccent && !isDark && lum < 175 && ((x + y) % 5 === 0)) {
          rgb = ACCENT_RGB;
        }

        data[idx] = rgb[0];
        data[idx + 1] = rgb[1];
        data[idx + 2] = rgb[2];
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
  };
})();
