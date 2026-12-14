import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const outputDir = 'dist';
const origin = 'https://www.sci-com-academy.co.za';
const pages = {
  about: {
    title: 'About Sci-Com Academy | Mining Education in South Africa',
    description: 'Learn how Sci-Com Academy supports South African mining professionals with practical learning in Strata Control and Rock Mechanics.',
  },
  programmes: {
    title: 'SCO & Rock Mechanics Courses | Sci-Com Academy',
    description: 'Explore online Strata Control Officer (SCO) and Rock Mechanics Paper 1 exam preparation programmes from Sci-Com Academy.',
  },
  mentorship: {
    title: 'Rock Engineering Mentorship | Sci-Com Academy',
    description: 'Get guidance from experienced mining professionals through Sci-Com Academy’s rock engineering mentorship programme.',
  },
  contact: {
    title: 'Contact Sci-Com Academy | Course Enquiries',
    description: 'Ask Sci-Com Academy about SCO training, Rock Mechanics Paper 1 preparation, mentorship, course dates and fees.',
  },
  gallery: {
    title: 'Training Gallery | Sci-Com Academy',
    description: 'See learning sessions, workshops and mentorship activities at Sci-Com Academy.',
  },
  team: {
    title: 'Mining Educators & Tutors | Sci-Com Academy',
    description: 'Meet the mining professionals supporting Sci-Com Academy learners in Strata Control and Rock Mechanics.',
  },
  apply: {
    title: 'Apply for SCO or Rock Mechanics Training | Sci-Com Academy',
    description: 'Enquire about enrolling in Sci-Com Academy’s online Strata Control, Rock Mechanics Paper 1 or mentorship programmes.',
  },
  'privacy-policy': {
    title: 'Privacy Policy | Sci-Com Academy',
    description: 'Read how Sci-Com Academy handles personal information for course enquiries and learner applications.',
  },
};

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const template = await readFile(join(outputDir, 'index.html'), 'utf8');
for (const [route, { title, description }] of Object.entries(pages)) {
  const canonical = `${origin}/${route}`;
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/, `$1${safeDescription}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, `$1${canonical}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/, `$1${safeTitle}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*("\s*\/?>)/, `$1${safeDescription}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*("\s*\/?>)/, `$1${canonical}$2`);
  const target = join(outputDir, route, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
