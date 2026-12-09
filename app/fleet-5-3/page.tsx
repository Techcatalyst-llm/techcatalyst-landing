import type { Metadata } from 'next';

import FleetLandingPage from '@/components/FleetLandingPage';

const title = 'Fleet 5.3 — подписки на GLM и Qwen | TechCatalyst';
const description =
  'Подписки на GLM и Qwen для разработчиков в одном продукте TechCatalyst. Лицензии для своей команды и партнёрская поставка с правом продажи по сублицензионному договору на согласованных условиях.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/fleet-5-3' },
  openGraph: {
    title,
    description,
    url: '/fleet-5-3',
    siteName: 'TechCatalyst',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/fleet-5-3/opengraph-image'] },
};

export default function FleetPage() {
  return <FleetLandingPage />;
}
