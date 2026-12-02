import PageHeading from '../components/PageHeading.jsx';
import PdfViewer from '../components/PdfViewer.jsx';
export default function OriginalDetail({ item }) {
  return <>
    <PageHeading eyebrow="Original Projects" title={item.title}/>
    <div className="document-page">
      <PdfViewer file={item.document} title={item.title}/>
    </div>
  </>;
}
