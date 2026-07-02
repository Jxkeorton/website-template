import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { COMPANY_NAME, EMAIL, PHONE } from '@/lib/constants'
import { breadcrumbSchema, buildSeoUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: `Terms | [COMPANY_NAME]`,
  description:
    'Terms of use for [COMPANY_NAME], covering website use, quotes, service terms, and liability.',
  alternates: {
    canonical: '/terms',
  },
}

export default function TermsPage() {
  return (
    <main>
      <JsonLd
        id="terms-breadcrumb-schema"
        data={breadcrumbSchema([
          { name: 'Home', url: buildSeoUrl('/') },
          { name: 'Terms', url: buildSeoUrl('/terms') },
        ])}
      />
      <section>
        <p>Legal</p>
        <h1>Terms</h1>
        <p>Last updated: [DATE]</p>

        <div>
          <section>
            <h2>Website use</h2>
            <p>
              This website is provided for general information about {COMPANY_NAME} and the
              [SERVICE_TYPE] services we offer. We may update website content at any time without
              notice.
            </p>
          </section>

          <section>
            <h2>Quotes and estimates</h2>
            <p>
              Any quote or estimate is based on information available at the time. Final prices,
              scope, and timelines may change if requirements, materials, site conditions, or
              specifications change after the initial quote.
            </p>
          </section>

          <section>
            <h2>Service terms</h2>
            <p>
              Full project-specific terms, including payment schedules and scope of works, are
              confirmed in writing before work begins.
            </p>
          </section>

          <section>
            <h2>Liability</h2>
            <p>
              We take reasonable care to keep website information accurate, but we do not guarantee
              it is complete or always up to date. To the extent permitted by law, we exclude
              liability for loss arising from use of this website.
            </p>
          </section>

          <section>
            <h2>Intellectual property</h2>
            <p>
              Website content, including text, images, branding, and layout, belongs to{' '}
              {COMPANY_NAME} unless otherwise stated and must not be reused without permission.
            </p>
          </section>

          <section>
            <h2>Governing law</h2>
            <p>
              These terms are governed by the laws of [JURISDICTION]. {/* e.g. England and Wales */}
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>Questions about these terms can be sent to:</p>
            <p>Email: {EMAIL}</p>
            <p>Phone: {PHONE}</p>
          </section>
        </div>
      </section>
    </main>
  )
}
