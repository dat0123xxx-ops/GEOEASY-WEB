/** Animate a child ring, never the Leaflet positioning element or geographic point. */
export const G01_SELECTION_MARKER = {
  className: 'custom-selected-pulse-marker',
  html: '<span class="g01-selected-pin" aria-hidden="true"><span class="g01-selection-ring"></span><span class="g01-selection-symbol">📍</span></span>',
  iconSize: [32, 32] as [number, number],
  iconAnchor: [16, 16] as [number, number],
};
