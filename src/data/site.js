export const site = {
  name: 'Rabia Ghafoor',
  initials: 'RG',
  navTitle: 'Project Title',
  subtitle: 'Writing · Research · Reflection',
  introduction: 'Welcome to my learning ePortfolio, a collection of original and revised work, research, and reflections.',
  about: '',
  reflection: '',
  email: '',
  portrait: '', // images/rabia.jpg
  introductionImage: '', // images/campus.jpg
  gallery: [], // { path: 'images/photo.jpg', alt: 'Description' }
  music: 'music/ambient.mp3',
  musicTitle: 'In Slow Motion',
};
export const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
