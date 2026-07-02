import type { MetadataRoute } from 'next'
import { COMPANY_NAME, SITE_URL, EMAIL, PHONE } from '@/lib/constants'
import { faqs, services } from '@/lib/site-content'

// Update SITE_URL in lib/constants.ts before going live.
const baseUrl = SITE_URL

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_NAME,
    url: baseUrl,
    logo: `${baseUrl}/logos/logo.png`,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: PHONE,
        email: EMAIL,
        availableLanguage: 'English',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      // Update with your address details
      streetAddress: '[STREET_ADDRESS]',
      addressLocality: '[CITY]',
      postalCode: '[POSTCODE]',
      addressCountry: '[COUNTRY_CODE]', // e.g. 'GB' or 'US'
    },
  }
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY_NAME,
    url: baseUrl,
    image: `${baseUrl}/images/og-image.png`,
    logo: `${baseUrl}/logos/logo.png`,
    telephone: PHONE,
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '[STREET_ADDRESS]',
      addressLocality: '[CITY]',
      postalCode: '[POSTCODE]',
      addressCountry: '[COUNTRY_CODE]',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: '[SERVICE_AREA_1]',
      },
      {
        '@type': 'AdministrativeArea',
        name: '[SERVICE_AREA_2]',
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    priceRange: '££',
  }
}

export function serviceSchemas() {
  return services.map((service) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: baseUrl,
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: '[SERVICE_AREA_1]',
      },
    ],
  }))
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY_NAME,
    url: baseUrl,
  }
}

export function buildSeoUrl(pathname: string) {
  return `${baseUrl}${pathname}`
}

export type MetadataSitemap = MetadataRoute.Sitemap
