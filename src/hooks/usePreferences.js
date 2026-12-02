import { useEffect, useState } from 'react';
function stored(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } }
function save(key, value) { try { localStorage.setItem(key, value); } catch {} }
const MIN_FONT_SIZE = 10;
const MAX_FONT_SIZE = 24;
const DEFAULT_FONT_SIZE = 16;
function readFontSize() {
  const value = Number(stored('rg-font-size', String(DEFAULT_FONT_SIZE)));
  return Number.isFinite(value) ? Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, value)) : DEFAULT_FONT_SIZE;
}
export function usePreferences() {
  const [theme, setTheme] = useState(() => stored('rg-theme', document.documentElement.dataset.theme || 'light'));
  const [motion, setMotion] = useState(() => stored('rg-motion', 'on'));
  const [fontSize, setFontSize] = useState(readFontSize);
  useEffect(() => { document.documentElement.style.fontSize = `${fontSize}px`; save('rg-font-size', String(fontSize)); }, [fontSize]);
  useEffect(() => { document.documentElement.dataset.theme = theme; save('rg-theme', theme); }, [theme]);
  useEffect(() => { document.documentElement.dataset.motion = motion; save('rg-motion', motion); }, [motion]);
  return { fontSize, canZoomOut: fontSize > MIN_FONT_SIZE, canZoomIn: fontSize < MAX_FONT_SIZE,
    zoomOut: () => setFontSize(n => Math.max(MIN_FONT_SIZE, n - 2)),
    zoomIn: () => setFontSize(n => Math.min(MAX_FONT_SIZE, n + 2)),
    resetZoom: () => setFontSize(DEFAULT_FONT_SIZE),
    theme, toggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark'), motion, toggleMotion: () => setMotion(m => m === 'on' ? 'off' : 'on') };
}
