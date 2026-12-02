import { useEffect, useRef, useState } from 'react';
import { asset, site } from '../data/site.js';
import Icon from './Icon.jsx';
export default function Controls({ theme, toggleTheme, motion, toggleMotion, fontSize, canZoomOut, canZoomIn, zoomOut, zoomIn, resetZoom }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [settings, setSettings] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { if (audio.current) audio.current.volume = volume; }, [volume]);
  useEffect(() => { const close = e => { if (e.key === 'Escape') { setSettings(false); setZoom(false); } }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, []);
  useEffect(() => { const pause = () => audio.current?.pause(); window.addEventListener('podcast-play', pause); return () => window.removeEventListener('podcast-play', pause); }, []);
  async function toggleMusic() {
    if (!audio.current) return;
    if (!audio.current.paused) { audio.current.pause(); return; }
    try { document.querySelectorAll('.podcast-player audio').forEach(player => player.pause()); setError(''); await audio.current.play(); } catch { setError('Music could not play. Please check the audio file and try again.'); }
  }
  return <aside className="controls" aria-label="Site preferences">
    {site.music && <audio ref={audio} src={asset(site.music)} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setError('Audio unavailable.'); }}/>}
    {settings && <div className="settings-panel"><div className="settings-heading"><strong>Preferences</strong><button className="icon-button" aria-label="Close preferences" onClick={() => setSettings(false)}><Icon name="close" size={16}/></button></div><label className="setting-row"><span>Animations</span><input type="checkbox" checked={motion === 'on'} onChange={toggleMotion}/></label><label className="volume-label">Music volume <span>{Math.round(volume * 100)}%</span><input type="range" min="0" max="1" step="0.05" value={volume} onChange={e => setVolume(Number(e.target.value))}/></label></div>}
    {zoom && <div className="settings-panel zoom-panel" id="text-zoom-panel" aria-label="Text size controls">
      <div className="settings-heading"><strong>Text size</strong><button className="icon-button" aria-label="Close text size controls" onClick={() => setZoom(false)}><Icon name="close" size={16}/></button></div>
      <div className="zoom-buttons">
        <button onClick={zoomOut} disabled={!canZoomOut} aria-label="Decrease text size" title="Decrease text size">A−</button>
        <button onClick={resetZoom} aria-label={`Text size ${Math.round(fontSize / 16 * 100)} percent. Reset to default`} title="Reset text size"><span aria-live="polite">{Math.round(fontSize / 16 * 100)}%</span></button>
        <button onClick={zoomIn} disabled={!canZoomIn} aria-label="Increase text size" title="Increase text size">A+</button>
      </div>
    </div>}
    {error && <div role="status" className="audio-error">{error}</div>}
    <div className="control-bar">
      {site.music && <button className="music-button" onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'} aria-pressed={playing}><span className="play-icon"><Icon name={playing ? 'pause' : 'play'} size={17}/></span><span className="music-label"><small>{playing ? 'NOW PLAYING' : 'AMBIENT MUSIC'}</small><span>{site.musicTitle}</span></span><span className={`equalizer ${playing ? 'playing' : ''}`} aria-hidden="true"><i/><i/><i/></span></button>}
      <button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title="Toggle theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'}/></button>
      <button className="icon-button zoom-toggle" onClick={() => { setZoom(!zoom); setSettings(false); }} aria-expanded={zoom} aria-controls={zoom ? 'text-zoom-panel' : undefined} aria-label="Adjust text size" title="Adjust text size"><span aria-hidden="true">A<span className="zoom-small-a">a</span></span></button>
      <button className="icon-button" onClick={() => { setSettings(!settings); setZoom(false); }} aria-expanded={settings} aria-label="Site preferences" title="Preferences"><Icon name="settings"/></button>
    </div>
  </aside>;
}
