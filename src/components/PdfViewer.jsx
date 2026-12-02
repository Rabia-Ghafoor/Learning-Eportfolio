import { asset } from '../data/site.js';
import { useMediaFile } from '../hooks/useMediaFile.js';
import Icon from './Icon.jsx';
export default function PdfViewer({ file, title, compact = false }) {
  const status = useMediaFile(file);
  const url = asset(file);
  if (status !== 'ready') return <div className="placeholder" role="status">{status === 'checking' ? 'Checking document…' : <>PDF not added yet. <code>public/{file}</code></>}</div>;
  return <section className="pdf-viewer" aria-label={title}>
    <div className="pdf-actions">
      <a className="secondary-button" href={url} target="_blank" rel="noreferrer">Open PDF <Icon name="diagonal" size={16}/></a>
      <a className="primary-button" href={url} download>Download PDF <Icon name="download" size={16}/></a>
    </div>
    {!compact && <iframe className="document-frame" title={`${title} PDF`} src={url}/>}
  </section>;
}
