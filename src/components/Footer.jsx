import { site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {site.name}</span>
    </footer>
  );
}
