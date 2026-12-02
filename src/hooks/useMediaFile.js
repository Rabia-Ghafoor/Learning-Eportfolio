import { useEffect, useState } from 'react';
import { asset } from '../data/site.js';
// A missing Vite asset may return the HTML app shell with HTTP 200.
export function useMediaFile(path) {
  const [state, setState] = useState({ path: '', status: 'checking' });
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    fetch(asset(path), { method: 'HEAD', signal: controller.signal })
      .then(response => {
        const type = response.headers.get('content-type') || '';
        setState({ path, status: response.ok && !type.includes('text/html') ? 'ready' : 'missing' });
      })
      .catch(error => { if (error.name !== 'AbortError') setState({ path, status: 'missing' }); });
    return () => controller.abort();
  }, [path]);
  return !path ? 'missing' : state.path === path ? state.status : 'checking';
}
