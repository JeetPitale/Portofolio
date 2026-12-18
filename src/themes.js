/**
 * Permanent Cinematic Champagne palette.
 */

export const THEME = {
  id: 'champagne',
  label: 'Cinematic Champagne',
  bgPrimary: '#0C0D0E',
  bgSecondary: '#202224',
  surfaceElevated: '#202224',
  surfaceCard: '#383631',
  borderTone: '#857662',
  accent: '#C9AE87',
  textPrimary: '#F4EFE6',
  // Three.js / WebGL colors derived strictly from Cinematic Champagne
  fogColor: '#0C0D0E',
  ambientSky: '#C9AE87',
  ambientGround: '#0C0D0E',
  keyLight: '#F4EFE6',
  rimLight: '#C9AE87',
  fillLight: '#857662',
  threadBase: '#857662',
  threadHighlight: '#C9AE87',
  cardRim: '#857662',
  particleColor: '#C9AE87',
  handTint: '#fff8ef',
};

export function applyThemeCssVars(theme = THEME) {
  const root = document.documentElement.style;
  root.setProperty('--bg-primary', theme.bgPrimary);
  root.setProperty('--bg-secondary', theme.bgSecondary);
  root.setProperty('--surface-elevated', theme.surfaceElevated);
  root.setProperty('--surface-card', theme.surfaceCard);
  root.setProperty('--border-tone', theme.borderTone);
  root.setProperty('--accent', theme.accent);
  root.setProperty('--text-primary', theme.textPrimary);
  document.documentElement.dataset.theme = theme.id;
}
