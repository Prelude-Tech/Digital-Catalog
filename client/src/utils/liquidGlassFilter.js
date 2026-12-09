/**
 * SVG Displacement & Chromatic Aberration Liquid Glass Filter
 * Adapted from https://github.com/nikdelvin/liquid-glass
 */

const filterCache = new Map();

export const supportsBackdropFilterUrl = (() => {
  if (typeof document === 'undefined') return false;
  const testEl = document.createElement('div');
  testEl.style.cssText = 'backdrop-filter: url(#test)';
  return (
    testEl.style.backdropFilter === 'url(#test)' ||
    testEl.style.backdropFilter === 'url("#test")'
  );
})();

export function getDisplacementMap({ height, width, radius, depth }) {
  const safeW = Math.max(1, Math.round(width));
  const safeH = Math.max(1, Math.round(height));
  const safeR = Math.max(0, Math.min(radius, Math.min(safeW, safeH) / 2));

  return (
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`<svg height="${safeH}" width="${safeW}" viewBox="0 0 ${safeW} ${safeH}" xmlns="http://www.w3.org/2000/svg">
    <style>
        .mix { mix-blend-mode: screen; }
    </style>
    <defs>
        <linearGradient
          id="Y"
          x1="0"
          x2="0"
          y1="${Math.ceil((safeR / safeH) * 15)}%"
          y2="${Math.floor(100 - (safeR / safeH) * 15)}%">
            <stop offset="0%" stop-color="#0F0" />
            <stop offset="100%" stop-color="#000" />
        </linearGradient>
        <linearGradient
          id="X"
          x1="${Math.ceil((safeR / safeW) * 15)}%"
          x2="${Math.floor(100 - (safeR / safeW) * 15)}%"
          y1="0"
          y2="0">
            <stop offset="0%" stop-color="#F00" />
            <stop offset="100%" stop-color="#000" />
        </linearGradient>
    </defs>

    <rect x="0" y="0" height="${safeH}" width="${safeW}" fill="#808080" />
    <g filter="blur(2px)">
      <rect x="0" y="0" height="${safeH}" width="${safeW}" fill="#000080" />
      <rect x="0" y="0" height="${safeH}" width="${safeW}" fill="url(#Y)" class="mix" />
      <rect x="0" y="0" height="${safeH}" width="${safeW}" fill="url(#X)" class="mix" />
      <rect
          x="${depth}"
          y="${depth}"
          height="${Math.max(1, safeH - 2 * depth)}"
          width="${Math.max(1, safeW - 2 * depth)}"
          fill="#808080"
          rx="${safeR}"
          ry="${safeR}"
          filter="blur(${depth}px)"
      />
    </g>
</svg>`)
  );
}

export function getDisplacementFilter({
  height,
  width,
  radius = 16,
  depth = 10,
  strength = 60,
  chromaticAberration = 2,
}) {
  const safeW = Math.max(1, Math.round(width));
  const safeH = Math.max(1, Math.round(height));
  const key = `${safeW}x${safeH}:${Math.round(radius)}:${depth}:${strength}:${chromaticAberration}`;
  if (filterCache.has(key)) return filterCache.get(key);

  const mapHref = getDisplacementMap({ height: safeH, width: safeW, radius, depth });
  const uri =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`<svg height="${safeH}" width="${safeW}" viewBox="0 0 ${safeW} ${safeH}" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <filter id="displace" color-interpolation-filters="sRGB">
            <feImage x="0" y="0" height="${safeH}" width="${safeW}" href="${mapHref}" result="displacementMap" />
            <feDisplacementMap
                transform-origin="center"
                in="SourceGraphic"
                in2="displacementMap"
                scale="${strength + chromaticAberration * 2}"
                xChannelSelector="R"
                yChannelSelector="G"
            />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="displacedR"
            />
            <feDisplacementMap
                in="SourceGraphic"
                in2="displacementMap"
                scale="${strength + chromaticAberration}"
                xChannelSelector="R"
                yChannelSelector="G"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="displacedG"
            />
            <feDisplacementMap
                in="SourceGraphic"
                in2="displacementMap"
                scale="${strength}"
                xChannelSelector="R"
                yChannelSelector="G"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="displacedB"
            />
            <feBlend in="displacedR" in2="displacedG" mode="screen"/>
            <feBlend in2="displacedB" mode="screen"/>
        </filter>
    </defs>
</svg>`) +
    '#displace';

  if (filterCache.size > 120) {
    filterCache.clear();
  }
  filterCache.set(key, uri);
  return uri;
}
