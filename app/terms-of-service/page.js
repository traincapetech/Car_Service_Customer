
import Link from "next/link";

export const metadata = {
  title: "Terms of Service | Addior Mechanics",
  description:
    "Read the terms and conditions governing automotive services, bookings, payments, vehicle pickup, delivery and warranties at Addior Mechanics.",
  alternates: {
    canonical: "https://www.addiormechanics.com/terms-of-service",
  },
};

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    paragraphs: [
      `Welcome to Addior Mechanics ("Addior Mechanics", "we", "us", or "our"). These Terms of Service govern your access to and use of www.addiormechanics.com, our customer portal, digital booking platform, and automotive maintenance and repair services.`,
      `By creating an account, booking a service, authorising repairs, or using our platform, you agree to these Terms of Service and our applicable policies.`,
      `Nothing in these Terms shall restrict any mandatory rights available to consumers under applicable Indian law.`,
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility and Customer Accounts",
    paragraphs: [
      `You must be at least 18 years of age and legally capable of entering into a binding agreement to independently book services through our platform.`,
    ],
    bullets: [
      "Provide accurate and complete personal and vehicle information.",
      "Maintain the confidentiality of your account credentials.",
      "Ensure that you are the vehicle owner or are authorised by the owner to request services.",
      "Notify us promptly of any unauthorised access to your account.",
      "Do not create fraudulent accounts or misuse the platform.",
    ],
  },
  {
    id: "services",
    title: "Scope of Automotive Services",
    paragraphs: [
      `Addior Mechanics provides automotive maintenance, inspection, diagnostics, repair and vehicle care services, subject to vehicle compatibility, workshop capacity and service availability.`,
    ],
    bullets: [
      "Periodic vehicle maintenance and servicing.",
      "Engine inspection and computerized diagnostics.",
      "Air conditioning and climate control services.",
      "Brake, suspension and steering maintenance.",
      "Battery and electrical system services.",
      "Tyre maintenance and wheel alignment.",
      "Vehicle detailing and ceramic coating.",
      "Vehicle pickup and delivery where available.",
    ],
  },
  {
    id: "bookings",
    title: "Service Bookings and Appointments",
    paragraphs: [
      `Customers may schedule automotive services through our website or authorised booking channels. Bookings are subject to confirmation, workshop availability, vehicle compatibility and operational capacity.`,
      `Customers are responsible for selecting the correct vehicle make, model, variant and requested service.`,
      `If an appointment cannot be fulfilled, we will communicate the available rescheduling, cancellation or refund options, as applicable.`,
    ],
  },
  {
    id: "inspection",
    title: "Vehicle Inspection and Repair Authorisation",
    paragraphs: [
      `Vehicles may undergo an initial inspection to determine their condition and identify maintenance or repair requirements.`,
      `If additional repairs, replacement parts or services are identified during inspection, the customer will be informed of the recommended work and associated charges.`,
      `Chargeable work outside the agreed service scope will not be undertaken without customer authorisation.`,
      `If a customer declines a recommended repair, any associated safety concerns may be documented in the service report. Customers should not operate vehicles that have been identified as unsafe.`,
    ],
  },
  {
    id: "pricing",
    title: "Pricing, Estimates and Taxes",
    paragraphs: [
      `Prices displayed on our platform apply to the specified service package, vehicle category and stated inclusions.`,
      `Fixed-price packages will be honoured for their confirmed scope, subject to the conditions disclosed at the time of booking.`,
      `Additional charges arising from separately authorised repairs, replacement parts or services will be communicated before such work is performed.`,
      `Applicable GST and other statutory charges will be disclosed in accordance with applicable law. Customers will receive an invoice for completed services.`,
    ],
  },
  {
    id: "payments",
    title: "Payments and Invoicing",
    paragraphs: [
      `Payments must be made through the payment methods authorised by Addior Mechanics and in accordance with the agreed payment terms.`,
      `Customers are responsible for paying the confirmed service charges and any additional work expressly authorised by them.`,
      `Electronic payments may be processed through third-party payment service providers and may be subject to their applicable terms.`,
      `Customers should report incorrect charges, duplicate payments or invoice discrepancies through our customer support channels.`,
    ],
  },
  {
    id: "pickup-delivery",
    title: "Vehicle Pickup and Delivery",
    paragraphs: [
      `Complimentary doorstep vehicle pickup and delivery are available for eligible bookings within supported service areas, subject to scheduling and operational availability.`,
      `Customers must provide accurate pickup and delivery addresses, valid contact information and the necessary vehicle keys and authorisation.`,
      `The vehicle's existing condition, visible damage, fuel level and other relevant details may be recorded during handover.`,
      `Customers are advised to remove cash, jewellery, electronic devices, personal documents and other valuables before handing over their vehicle.`,
      `Vehicles may be driven by authorised personnel for transportation, diagnostics, road testing and quality assurance.`,
      `Pickup and delivery times are estimates and may be affected by traffic, weather, workshop requirements or other circumstances. Any applicable responsibility for vehicle damage or loss will be determined in accordance with the facts and applicable law.`,
    ],
  },
  {
    id: "spare-parts",
    title: "Genuine Spare Parts and Components",
    paragraphs: [
      `Addior Mechanics uses genuine OEM or OES spare parts in accordance with its published service commitments and the confirmed service scope.`,
      `Part availability may vary depending on the vehicle make, model, manufacturing year and supplier availability.`,
      `Any proposed alternative component will be disclosed to the customer and will require approval before installation.`,
      `Replacement parts may carry separate manufacturer or supplier warranties. Applicable warranty details will be communicated through the service invoice or supporting documentation.`,
    ],
  },
  {
    id: "warranty",
    title: "Service Warranty",
    paragraphs: [
      `Addior Mechanics provides a six-month service warranty in accordance with its advertised commitments and applicable warranty conditions.`,
      `Warranty coverage relates to eligible work performed and components supplied as part of the relevant service.`,
      `Manufacturer or supplier warranties for replacement parts may have different coverage periods and conditions.`,
      `Customers requesting warranty assistance should provide the original service invoice, vehicle details and a description of the reported issue.`,
      `Warranty exclusions must be reasonably connected to the reported defect and shall not override applicable consumer rights.`,
    ],
    bullets: [
      "Normal wear and tear unrelated to defective service.",
      "Damage caused by accidents, misuse or external events.",
      "Unrelated mechanical or electrical failures.",
      "Damage attributable to unauthorised modifications or subsequent repairs.",
      "Damage caused by failure to follow documented maintenance or safety instructions.",
    ],
  },
  {
    id: "cancellations",
    title: "Cancellation, Rescheduling and Refunds",
    paragraphs: [
      `Customers may request cancellation or rescheduling through authorised customer support or available booking management features.`,
      `Refund eligibility will depend on the stage of the booking, whether work has commenced, and the cancellation conditions disclosed and accepted at the time of booking.`,
      `Any cancellation charge must be disclosed in advance and comply with applicable consumer protection requirements.`,
      `Where a refund is due, it will be processed through the original payment method where reasonably practicable, or another mutually agreed method.`,
      `Nothing in this section limits a customer's statutory entitlement to a refund, replacement, compensation or other remedy.`,
    ],
  },
  {
    id: "customer-responsibilities",
    title: "Customer Responsibilities",
    paragraphs: [
      `Customers are expected to cooperate with Addior Mechanics to facilitate safe and accurate vehicle servicing.`,
    ],
    bullets: [
      "Provide accurate vehicle information and relevant service history.",
      "Disclose known defects, accident damage and safety concerns.",
      "Provide lawful authorisation for vehicle servicing and transportation.",
      "Remove personal valuables before vehicle handover.",
      "Review and respond to repair approval requests.",
      "Follow reasonable maintenance and safety recommendations.",
      "Treat workshop staff, technicians and support personnel respectfully.",
    ],
  },
  {
    id: "tracking",
    title: "Digital Service Tracking and Documentation",
    paragraphs: [
      `Our platform may provide digital inspection reports, photographs, videos, diagnostic information, service updates and vehicle maintenance records.`,
      `Service progress updates may be affected by connectivity, technical limitations or workshop operations and may not always be instantaneous.`,
      `Diagnostic information is intended to assist with vehicle servicing and does not constitute a guarantee that every existing or future mechanical issue has been identified.`,
      `Vehicle photographs, recordings and diagnostic information will be handled in accordance with our Privacy Policy and applicable law.`,
    ],
  },
  {
    id: "platform-use",
    title: "Acceptable Use of the Platform",
    paragraphs: [
      `Customers must use the Addior Mechanics platform lawfully and must not interfere with its security, integrity or availability.`,
    ],
    bullets: [
      "Do not submit false, misleading or fraudulent information.",
      "Do not attempt to access another customer's account.",
      "Do not introduce malware or harmful software.",
      "Do not attempt to bypass platform security controls.",
      "Do not misuse promotional offers, refunds or payment systems.",
      "Do not use the platform to engage in unlawful activities.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property Rights",
    paragraphs: [
      `The Addior Mechanics website, software, branding, original content, graphics, service documentation and platform features are owned by or licensed to Addior Mechanics.`,
      `Customers may access the platform and download their own service records and invoices for lawful personal purposes.`,
      `Unauthorised commercial reproduction, distribution or exploitation of protected platform content is prohibited.`,
      `Third-party vehicle manufacturer names, trademarks and logos remain the property of their respective owners.`,
    ],
  },
  {
    id: "privacy",
    title: "Privacy and Data Protection",
    paragraphs: [
      `We may collect personal information, contact details, vehicle information, service history, booking records and payment-related information to provide and administer our services.`,
      `Personal information will be handled in accordance with our Privacy Policy and applicable data protection requirements.`,
      `Service-related communications may be sent to customers regarding bookings, repair approvals, invoices, delivery updates and warranty assistance.`,
      `Marketing communications will be managed in accordance with applicable consent and opt-out requirements.`,
    ],
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    paragraphs: [
      `Addior Mechanics will exercise reasonable skill and care in providing automotive services.`,
      `We are not responsible for losses arising solely from pre-existing defects, unrelated mechanical failures, inaccurate information supplied by customers or circumstances outside our reasonable control, except where liability arises under applicable law.`,
      `Nothing in these Terms excludes or limits liability for fraud, negligence, wilful misconduct, deficient services or any liability that cannot lawfully be excluded or limited.`,
      `Any dispute concerning vehicle damage, service quality or financial loss will be assessed based on the relevant evidence and applicable legal obligations.`,
    ],
  },
  {
    id: "force-majeure",
    title: "Events Beyond Reasonable Control",
    paragraphs: [
      `Service availability and completion times may be affected by natural disasters, extreme weather, government restrictions, transportation disruptions, supply shortages or other events beyond reasonable control.`,
      `Where such events affect a confirmed booking, we will take reasonable steps to notify the customer and provide appropriate alternatives or remedies.`,
    ],
  },
  {
    id: "termination",
    title: "Account Suspension and Termination",
    paragraphs: [
      `Addior Mechanics may restrict or suspend access to the platform where reasonably necessary to address fraud, security threats, unlawful conduct or material violations of these Terms.`,
      `Customers may request account closure through the available customer support channels.`,
      `Account suspension or closure does not remove existing payment obligations, warranty entitlements or statutory consumer rights.`,
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law and Dispute Resolution",
    paragraphs: [
      `These Terms of Service shall be governed by the applicable laws of India.`,
      `Customers are encouraged to first contact Addior Mechanics to seek an amicable resolution of service-related complaints or disputes.`,
      `Where a dispute cannot be resolved amicably, either party may pursue remedies before a court, consumer commission or other authority having lawful jurisdiction.`,
      `Nothing in these Terms restricts the customer's right to seek remedies under the Consumer Protection Act, 2019, or other applicable legislation.`,
    ],
  },
  {
    id: "amendments",
    title: "Changes to These Terms",
    paragraphs: [
      `Addior Mechanics may update these Terms of Service to reflect changes in its services, business operations, legal obligations or platform features.`,
      `The revised Terms will be published on this page with an updated effective date. Material changes will be communicated where required by applicable law.`,
      `Changes will not retrospectively remove rights or benefits associated with previously confirmed bookings without a lawful basis.`,
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-12">
          <nav className="mb-8 flex items-center gap-3 text-sm text-slate-400">
            <Link
              href="/"
              className="transition hover:text-white"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Terms of Service</span>
          </nav>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Legal & Compliance
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Terms of <span className="text-red-500">Service</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            Understand the terms governing your automotive
            services, vehicle maintenance, bookings and
            experience with Addior Mechanics.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2">
              Effective Date: [Insert effective date]
            </span>
            <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2">
              Version 1.0
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">

          {/* Desktop Table of Contents */}
          <aside className="sticky top-28 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:block">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-500">
              Table of Contents
            </h2>

            <nav className="max-h-[65vh] space-y-1 overflow-y-auto pr-2">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-red-50 hover:text-red-600"
                >
                  <span className="text-xs font-semibold text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </a>
              ))}

              <a
                href="#contact"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-red-50 hover:text-red-600"
              >
                <span className="text-xs font-semibold text-slate-400">
                  {sections.length + 1}
                </span>
                Contact & Grievances
              </a>
            </nav>
          </aside>

          {/* Mobile Table of Contents */}
          <details className="rounded-xl border border-slate-200 bg-white p-5 lg:hidden">
            <summary className="cursor-pointer font-semibold">
              Table of Contents
            </summary>

            <nav className="mt-4 space-y-3">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm text-slate-600 hover:text-red-600"
                >
                  {index + 1}. {section.title}
                </a>
              ))}
              <a href="#contact" className="block text-sm text-slate-600">
                {sections.length + 1}. Contact & Grievances
              </a>
            </nav>
          </details>

          {/* Legal Document */}
          <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 bg-slate-50 p-6 md:p-8">
              <h2 className="text-xl font-bold">
                Important Information
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Please read these Terms of Service carefully
                before booking any automotive service or using
                the Addior Mechanics platform. These terms
                describe our respective rights, responsibilities
                and service conditions.
              </p>
            </div>

            <div className="divide-y divide-slate-100 px-6 md:px-10">

              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-32 py-8 md:py-10"
                >
                  <div className="mb-5 flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="pt-1 text-xl font-bold tracking-tight md:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-sm leading-7 text-slate-600 md:text-base md:leading-8"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {"bullets" in section &&
                      section.bullets && (
                        <ul className="mt-5 space-y-3 rounded-xl bg-slate-50 p-5">
                          {section.bullets.map((bullet, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-sm leading-7 text-slate-600 md:text-base"
                            >
                              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                  </div>
                </section>
              ))}

              {/* Contact Section */}
              <section
                id="contact"
                className="scroll-mt-32 py-10"
              >
                <div className="mb-5 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                    {sections.length + 1}
                  </span>
                  <h2 className="pt-1 text-xl font-bold md:text-2xl">
                    Contact & Grievances
                  </h2>
                </div>

                <p className="mb-6 leading-7 text-slate-600">
                  For questions regarding these Terms of
                  Service, complaints, warranty assistance
                  or billing disputes, please contact our
                  customer support team.
                </p>

                <div className="rounded-2xl bg-slate-950 p-6 text-white md:p-8">
                  <h3 className="text-xl font-bold">
                    Addior Mechanics
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Automotive Service & Management Platform
                  </p>

                  <div className="mt-6 space-y-5 text-sm">
                    <div>
                      <p className="text-slate-400">
                        Legal Entity
                      </p>
                      <p className="mt-1">
                        [Registered company name]
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Website
                      </p>
                      <a
                        href="https://www.addiormechanics.com/"
                        className="mt-1 inline-block break-all hover:text-red-400"
                      >
                        www.addiormechanics.com
                      </a>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Customer Support
                      </p>
                      <a
                        href="tel:+9118002098800"
                        className="mt-1 inline-block hover:text-red-400"
                      >
                        1800-209-8800
                      </a>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Support Hours
                      </p>
                      <p className="mt-1">
                        Monday – Sunday, 7:00 AM – 9:00 PM
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Support Email
                      </p>
                      <p className="mt-1">
                        [Official support email]
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Registered Office
                      </p>
                      <p className="mt-1">
                        [Registered office address]
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Grievance Officer
                      </p>
                      <p className="mt-1">
                        [Name and official contact details]
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Bottom Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 p-6 md:p-8">
              <p className="text-xs text-slate-500">
                © {new Date().getFullYear()} Addior Mechanics.
                All rights reserved.
              </p>

              <Link
                href="/"
                className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                ← Back to Home
              </Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
