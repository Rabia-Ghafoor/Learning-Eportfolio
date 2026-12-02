import { useEffect, useState } from 'react';
const getRoute = () => window.location.hash.slice(1).split('?')[0] || '/';
export function useRoute() {
  const [route, setRoute] = useState(getRoute);
  useEffect(() => {
    function onChange() { setRoute(getRoute()); }
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
