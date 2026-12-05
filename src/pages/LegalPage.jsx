import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { Reveal } from '../components/Reveal';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 1, 2026',
    intro:
      'At GoVenture Travel Agency ("GoVenture", "we", "our"), protecting your personal data is part of our Locked Final Price and Total Transparency promise. This policy explains what we collect when you request a quote or book a trip, and how we keep it safe.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: [
          'Traveler details: full name, email address, WhatsApp/phone number, passport details required by airlines, date of birth, and accessibility or dietary preferences you choose to share.',
          'Booking & payment metadata: selected package, departure dates, number of travelers, promo codes applied, and billing status. Full card numbers are never stored on GoVenture servers; payments are processed by PCI-DSS Level 1 gateways using 256-bit SSL and 3D Secure.',
          'Usage data: anonymized device, browser, and interaction events that help us keep our 1-click booking flow fast and reliable.',
        ],
      },
      {
        heading: '2. How We Use Your Information',
        body: [
          'To quote, reserve, and issue flights, boutique stays, transfers, insurance, and excursions in your itinerary.',
          'To deliver our 1-Hour Click Guarantee—monitoring schedule disruptions and re-aligning connections, transfers, and hotel check-ins inside your app.',
          'To connect you with your 24/7 human co-pilot over WhatsApp, email, or in-app chat.',
          'To send deal alerts such as EARLY15 or CLICKGO150 only when you have opted in; every message includes a one-click unsubscribe.',
        ],
      },
      {
        heading: '3. Sharing with Vetted Partners',
        body: [
          'We share only the minimum traveler details required with airlines, ferry operators, inspected hotels, licensed local guides, and travel insurance underwriters strictly to fulfill your booking.',
          'We never sell or rent your personal information to data brokers or third-party advertisers.',
        ],
      },
      {
        heading: '4. Data Retention & Security',
        body: [
          'Booking records are retained as required by aviation, tax, and consumer-protection regulations in the jurisdictions where we operate (Miami, Madrid, and Mexico City).',
          'Access to traveler records is restricted to authorized trip designers and support specialists under role-based access controls and encryption in transit and at rest.',
        ],
      },
      {
        heading: '5. Your Rights & Contact',
        body: [
          'Depending on your location (including GDPR and applicable Mexican and U.S. state privacy laws), you may request access, correction, portability, or deletion of your personal data.',
          'Email hello@goventure.travel with the subject "Privacy Request" and our Traveler Desk will respond within 30 days.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: December 1, 2026',
    intro:
      'These Terms of Service govern quotes, reservations, and travel services provided by GoVenture Travel Agency. By confirming a booking online, you agree to the transparent rules below.',
    sections: [
      {
        heading: '1. Quotes & Locked Final Price',
        body: [
          'Listed package rates include round-trip flights from major hubs, airport taxes, and hotel fees unless expressly marked as excluded (such as gratuities, alcoholic beverages, or personal expenses).',
          'Your final rate is locked once your reservation deposit or full payment is confirmed and digital vouchers are issued.',
        ],
      },
      {
        heading: '2. Payments & 25% Deposit',
        body: [
          'You can lock your spot and rate with 25% down. The remaining balance is due no later than 20 days prior to departure.',
          'We accept Visa, Mastercard, and Amex (including eligible 0% APR monthly plans), fee-free ACH/bank wire, and PayPal through encrypted checkout links.',
          'If the balance is not received by the due date, GoVenture will attempt to contact you before releasing held inventory under the cancellation schedule.',
        ],
      },
      {
        heading: '3. Cancellation & Date Changes',
        body: [
          '30+ days before departure: 100% full refund; date changes are free (airline fare difference only).',
          '15 to 29 days before departure: 75% refund or 100% GoVenture travel credit; includes 1 free date change.',
          'Under 14 days before departure: 50% GoVenture credit valid for 12 months; date changes follow airline policy.',
        ],
      },
      {
        heading: '4. 1-Hour Click Guarantee',
        body: [
          'If your airline cancels or severely delays a flight on your GoVenture itinerary, our team automatically re-aligns connections, private transfers, and hotel check-in within 60 minutes of the airline notice at no additional service fee.',
          'Any fare difference imposed directly by a carrier outside our partner agreements will be communicated transparently before reissue.',
        ],
      },
      {
        heading: '5. Promotions',
        body: [
          'EARLY15 grants 15% off Limitless and Couples packages booked at least 60 days ahead and is valid through 12/31/2026.',
          'CLICKGO150 grants $150 USD credit toward excursions or suite upgrades when completing an online booking in a single session.',
          'Promotional codes cannot be combined with other offers unless explicitly stated at checkout.',
        ],
      },
      {
        heading: '6. Travel Documents & Insurance',
        body: [
          'Travelers are responsible for holding a valid passport and any required visas or vaccinations. Your GoVenture advisor verifies up-to-date entry rules before ticket issuance.',
          'Every package includes international medical assistance, baggage delay protection, and 24/7 emergency hotline access as described in your policy certificate.',
        ],
      },
    ],
  },
};

export default function LegalPage({ type = 'privacy' }) {
  const doc = LEGAL_CONTENT[type] ?? LEGAL_CONTENT.privacy;

  return (
    <div className="bg-light-surface py-section-sm lg:py-section-md">
      <div className="mx-auto flex max-w-4xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <Reveal className="flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-1 font-label text-label-md text-light-primary transition-transform hover:-translate-x-0.5"
          >
            <Icon name="arrow_back" size={16} />
            Back to home
          </Link>
          <h1 className="font-display text-display-md-mobile text-light-primary md:text-display-md">
            {doc.title}
          </h1>
          <span className="font-label text-label-sm text-light-on-surface-variant">{doc.updated}</span>
          <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
            {doc.intro}
          </p>
        </Reveal>

        <div className="flex flex-col gap-gutter-lg">
          {doc.sections.map((section, i) => (
            <Reveal
              key={section.heading}
              as="section"
              delay={Math.min(i * 0.04, 0.2)}
              className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg"
            >
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                {section.heading}
              </h2>
              <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="flex flex-col items-start justify-between gap-gutter-md rounded-xl bg-light-primary p-gutter-lg text-light-on-primary sm:flex-row sm:items-center sm:p-gutter-xl">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-sm text-light-on-primary">
              Questions about our {type === 'privacy' ? 'privacy practices' : 'booking terms'}?
            </h2>
            <p className="font-body text-body-sm text-light-on-primary/90">
              Our 24/7 Traveler Desk is ready at hello@goventure.travel.
            </p>
          </div>
          <MotionButton quote={{ intent: 'advice' }} variant="orange" icon="support_agent">
            Chat with an advisor
          </MotionButton>
        </Reveal>
      </div>
    </div>
  );
}
