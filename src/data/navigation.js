import { projects, versions } from './projects.js';
export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About Me', path: '/about' },
  ...versions.map(v => ({ label: v.label, path: `/${v.id}`, children: projects.filter(p => p.version === v.id).map(p => ({ label: p.title, path: p.path })) })),
  { label: 'Reflection', path: '/reflection' },
];
