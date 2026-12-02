import { useEffect, useRef } from 'react';
import ParticleBackground from './components/ParticleBackground.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Controls from './components/Controls.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Reflection from './pages/Reflection.jsx';
import Detail from './pages/Detail.jsx';
import { projects, versions } from './data/projects.js';
import { site } from './data/site.js';
import { useRoute } from './hooks/useRoute.js';
import { usePreferences } from './hooks/usePreferences.js';
export default function App() {
  const route = useRoute(); const prefs = usePreferences(); const main = useRef(null); const initial = useRef(true);
  const item = projects.find(p => p.path === route);
  const version = versions.find(v => `/${v.id}` === route);
  const title = item ? `${item.title} (${item.version})` : version?.label || ({ '/': 'Learning ePortfolio', '/about': 'About Me', '/reflection': 'Reflection' })[route] || 'Page not found';
  useEffect(() => { document.title = `${title} | ${site.name}`; window.scrollTo(0,0); if (!initial.current) main.current?.focus({preventScroll:true}); initial.current = false; }, [route,title]);
  return <><ParticleBackground theme={prefs.theme} motion={prefs.motion}/><CustomCursor/><a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); main.current?.focus(); }}>Skip to content</a><Navbar route={route}/><main id="main-content" tabIndex={-1} ref={main} className="main"><div className="page-enter" key={route}>{route === '/' ? <Home/> : route === '/about' ? <About/> : route === '/reflection' ? <Reflection/> : version ? <Projects version={version}/> : item ? <Detail item={item}/> : <div className="empty-state"><h1>Page not found</h1><a href="#/">Return home</a></div>}</div></main><Footer/><Controls {...prefs}/></>;
}
