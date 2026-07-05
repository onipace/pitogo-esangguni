import type { Metadata } from 'next';
import * as fs from 'fs';
import * as path from 'path';
import FaqClient from './faq-client';
import Navbar from '@/components/landing/navbar';
import Footer from '@/components/landing/footer';
import { getSiteConfig } from '@/lib/data/cms';

export const metadata: Metadata = {
  title: 'FAQ - Municipality of Pitogo, Quezon | Mga Madalas Itanong',
  description:
    'Frequently asked questions about Municipality of Pitogo services: business permits, barangay clearance, real property tax, civil registry, building permits, and more. Alamin ang mga requirements, fees, at proseso ng LGU ng Pitogo, Quezon.',
  keywords: [
    'Pitogo FAQ',
    'Municipality of Pitogo',
    'Pitogo Quezon',
    'business permit Pitogo',
    'barangay clearance',
    'real property tax Pitogo',
    'civil registry Pitogo',
    'eSANGGUNI',
    'Sangguniang Bayan ng Pitogo',
    'municipal services Quezon',
  ],
  openGraph: {
    title: 'FAQ - Municipality of Pitogo, Quezon',
    description:
      'Answers to frequently asked questions about Pitogo LGU services, requirements, fees, and processes.',
    locale: 'en_PH',
    type: 'website',
    url: 'https://pitogo.esangguni.ph/faq',
  },
  alternates: {
    canonical: 'https://pitogo.esangguni.ph/faq',
  },
};

interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

function getFaqData(): FaqItem[] {
  const faqPath = path.join(process.cwd(), 'src/lib/data/faq-data.json');
  if (!fs.existsSync(faqPath)) return [];
  return JSON.parse(fs.readFileSync(faqPath, 'utf-8'));
}

function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export default function FaqPage() {
  const faqs = getFaqData();
  const categories = [...new Set(faqs.map((f) => f.category))];
  const faqSchema = buildFaqSchema(faqs);
  const config = getSiteConfig();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <FaqClient faqs={faqs} categories={categories} />
      <Footer config={config} />
    </>
  );
}
