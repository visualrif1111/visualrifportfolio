import TheEpiphanies from '@/app/TheEpiphanies';
import { JsonLd } from '@/app/components/JsonLd';
import { projectJsonLd, projectMetadata } from '@/app/seo';
import ogImage from '@/imports/the-epiphanies/social/og-epiphanies.jpg';

const PATH = '/projects/the-epiphanies';
const DESCRIPTION =
  'Explore The Epiphanies by VISUALRIF, a personal tattoo concept combining symbolic illustration, creative direction, anatomical composition and AI-assisted visualisation.';

export const metadata = projectMetadata(PATH, {
  title: 'The Epiphanies — Illustrative Tattoo Concept | VISUALRIF',
  description: DESCRIPTION,
  image: ogImage,
});

export default function Page() {
  return (
    <>
      <JsonLd data={projectJsonLd(PATH, 'The Epiphanies', DESCRIPTION)} />
      <TheEpiphanies />
    </>
  );
}
