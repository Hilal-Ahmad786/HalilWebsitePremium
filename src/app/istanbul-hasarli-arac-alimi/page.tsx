import type { Metadata } from 'next';
import CityPage from '@/app/[citySlug]/page';
import { cityContent } from '@/data/city-content';

const content = cityContent.istanbul;
export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: '/istanbul-hasarli-arac-alimi' },
};
export default function IstanbulPage(){ return <CityPage params={Promise.resolve({ citySlug: 'istanbul-hasarli-arac-alimi' })} />; }
