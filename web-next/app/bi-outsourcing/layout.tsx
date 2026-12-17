import type { Metadata } from 'next'
import { routeMetadata } from '@/lib/i18n.server'
import { ARTICLE, FAQS } from './content'

export function generateMetadata(): Promise<Metadata> {
  return routeMetadata({
    fa: ARTICLE.metaTitle,
    en: 'BI Outsourcing: Replacement or Complement to Your In-house Team?',
    description: ARTICLE.description,
    canonical: ARTICLE.path,
  })
}

const url = `https://vitrayco.com${ARTICLE.path}`

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: ARTICLE.metaTitle,
      description: ARTICLE.description,
      inLanguage: 'fa',
      datePublished: ARTICLE.published,
      dateModified: ARTICLE.modified,
      image: {
        '@type': 'ImageObject',
        url: `${url}/opengraph-image.png`,
        width: 1200,
        height: 630,
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      url,
      author: { '@type': 'Organization', name: 'ویترای', url: 'https://vitrayco.com' },
      publisher: {
        '@type': 'Organization',
        name: 'ویترای',
        alternateName: 'Vitray',
        url: 'https://vitrayco.com',
        logo: { '@type': 'ImageObject', url: 'https://vitrayco.com/Vitray.png' },
      },
      about: [
        { '@type': 'Thing', name: 'Business Intelligence' },
        { '@type': 'Thing', name: 'BI Outsourcing' },
      ],
      keywords: 'برون‌سپاری هوش تجاری، تیم تخصصی BI، هوش تجاری، Business Intelligence، پشتیبانی BI، یکپارچه‌سازی داده',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://vitrayco.com' },
        { '@type': 'ListItem', position: 2, name: 'راهکار هوش تجاری', item: 'https://vitrayco.com/bi-solution' },
        { '@type': 'ListItem', position: 3, name: ARTICLE.metaTitle, item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

export default function BiOutsourcingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
