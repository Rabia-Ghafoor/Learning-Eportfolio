// Place files in public/documents and public/audio using the names below.
const assignments = [
  { slug: 'reading-as-a-lens', filename: 'reading-as-a-lens', title: 'Reading as a Lens', category: 'Analytical writing', description: 'An analytical essay.' },
  { slug: 'inquiry-based-research-essay', filename: 'inquiry-based-research', title: 'Inquiry-Based Research Essay', category: 'Research & writing', description: 'An inquiry-based research essay.' },
  { slug: 'podcast', filename: 'podcast-reflection', title: 'Podcast + Reflection Essay', category: 'Audio storytelling', description: 'A podcast and its accompanying reflection essay.' },
];
export const versions = [{ id: 'original', label: 'Original Projects' }, { id: 'revised', label: 'Revised Projects' }];
// Add your original podcast introduction and process notes here.
const originalContent = { podcast: { paragraphs: [], process: [] } };
// Add your revised project introductions and process notes here.
const revisedContent = {
  'reading-as-a-lens': { paragraphs: [], process: [] },
  'inquiry-based-research-essay': { paragraphs: [], process: [] },
  podcast: { paragraphs: [], process: [] },
};
export const projects = versions.flatMap(v => assignments.map(a => ({
  ...a, ...(v.id === 'revised' ? revisedContent[a.slug] : originalContent[a.slug]),
  document: `documents/${v.id}/${a.filename}.pdf`,
  audio: a.slug === 'podcast' ? `audio/${v.id}-podcast.mp3` : '',
  version: v.id, versionLabel: v.label, path: `/${v.id}/${a.slug}`,
})));
