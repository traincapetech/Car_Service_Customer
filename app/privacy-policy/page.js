
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Addior Mechanics",
  description:
    "Learn how Addior Mechanics collects, uses, stores and protects your personal information, vehicle data, service records and payment information.",
  alternates: {
    canonical: "https://www.addiormechanics.com/privacy-policy",
  },
};

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      `Addior Mechanics ("Addior Mechanics", "we", "us", or "our") respects your privacy and is committed to protecting your personal information.`,
      `This Privacy Policy explains how we collect, use, process, store, disclose and protect personal information when you visit www.addiormechanics.com, create an account, book automotive services or interact with our customer support team.`,
      `This policy applies to our website, customer portal, digital booking platform and associated automotive services.`,
    ],
  },
  {
    id: "information-collected",
    title: "Information We Collect",
    paragraphs: [
      `Depending on your interaction with Addior Mechanics, we may collect the following categories of information:`,
    ],
    groups: [
      {
        title: "Personal Information",
        items: [
          "Full name.",
          "Email address.",
          "Mobile number.",
          "Residential, billing and service addresses.",
          "Account registration and authentication information.",
          "Customer support communications.",
        ],
      },
      {
        title: "Vehicle Information",
        items: [
          "Vehicle registration number.",
          "Vehicle make, model, variant and manufacturing year.",
          "Fuel type and odometer reading.",
          "Vehicle identification number (VIN), where required.",
          "Vehicle ownership or authorisation details, where necessary.",
          "Vehicle condition, maintenance and repair history.",
          "Diagnostic reports and inspection records.",
          "Vehicle photographs and videos captured during servicing.",
        ],
      },
      {
        title: "Booking and Transaction Information",
        items: [
          "Service bookings and appointment schedules.",
          "Selected service packages.",
          "Repair estimates and customer approvals.",
          "Invoices, GST information and transaction references.",
          "Payment status and refund records.",
          "Warranty claims and service history.",
        ],
      },
      {
        title: "Technical Information",
        items: [
          "IP address.",
          "Browser type and version.",
          "Device type and operating system.",
          "Website interaction and usage information.",
          "Session identifiers and cookie preferences.",
          "Security and authentication logs.",
        ],
      },
    ],
  },
  {
    id: "collection-methods",
    title: "How We Collect Information",
    paragraphs: [
      `We may collect information directly from you, automatically through your interaction with our platform, or from authorised service providers where necessary.`,
    ],
    bullets: [
      "When you create or update your customer account.",
      "When you book or request an automotive service.",
      "When you submit vehicle details or service requirements.",
      "When you make a payment or request a refund.",
      "When you communicate with our support team.",
      "During vehicle pickup, inspection, servicing and delivery.",
      "Through essential cookies and authorised analytics technologies.",
      "Through payment processors and authorised service partners.",
    ],
  },
  {
    id: "information-usage",
    title: "How We Use Your Information",
    paragraphs: [
      `We process personal information for specified and legitimate purposes associated with providing, maintaining and improving our services.`,
    ],
    bullets: [
      "Creating and managing customer accounts.",
      "Authenticating users and securing account access.",
      "Processing automotive service bookings.",
      "Identifying suitable services and compatible spare parts.",
      "Preparing service estimates and obtaining repair approvals.",
      "Coordinating vehicle pickup and delivery.",
      "Providing service progress updates.",
      "Processing payments, refunds and invoices.",
      "Maintaining vehicle service and warranty records.",
      "Responding to customer enquiries and complaints.",
      "Detecting fraud, unauthorised access and security incidents.",
      "Improving website functionality and customer experience.",
      "Complying with applicable legal, taxation and regulatory obligations.",
      "Sending promotional communications where legally permitted.",
    ],
  },
  {
    id: "consent",
    title: "Consent and Lawful Processing",
    paragraphs: [
      `We process personal data based on your consent or another permitted ground under applicable law.`,
      `Where consent is required, we will provide appropriate notice explaining the personal data being collected and the purposes for which it will be processed.`,
      `Consent for optional promotional communications will be managed separately from processing necessary to provide requested services.`,
      `You may withdraw your consent through available account settings or by contacting our support team. Withdrawal will not affect the lawfulness of processing carried out before such withdrawal.`,
      `Certain services may become unavailable if information necessary to provide those services is not supplied or if the relevant consent is withdrawn.`,
    ],
  },
  {
    id: "vehicle-data",
    title: "Vehicle Data and Inspection Records",
    paragraphs: [
      `As part of our automotive services, we may collect and maintain vehicle-related information to facilitate diagnostics, repairs, maintenance, quality assurance and warranty support.`,
      `Vehicle inspection photographs, videos and diagnostic reports may be captured to document vehicle condition, identify mechanical issues and communicate recommended repairs.`,
      `Such information may be shared with authorised technicians, service personnel and the relevant customer where necessary to complete the requested service.`,
      `Vehicle photographs and inspection records will not be used for unrelated promotional purposes without appropriate permission where required.`,
      `Customers should avoid leaving unnecessary personal documents or sensitive belongings inside vehicles submitted for servicing.`,
    ],
  },
  {
    id: "location-data",
    title: "Location, Pickup and Delivery Information",
    paragraphs: [
      `When you request doorstep vehicle pickup or delivery, we collect the address and contact information necessary to coordinate transportation.`,
      `Where location-enabled functionality is available, precise device location will only be accessed with appropriate permission and for the disclosed purpose.`,
      `Location information may be shared with authorised pickup and delivery personnel to fulfil the requested service.`,
      `You may manage device-level location permissions through your browser or device settings.`,
    ],
  },
  {
    id: "payments",
    title: "Payment and Financial Information",
    paragraphs: [
      `Payments made through our platform may be processed by authorised third-party payment service providers.`,
      `We may retain transaction identifiers, payment status, invoice information, refund records and other information necessary for accounting, reconciliation and customer support.`,
      `Where payment details are entered directly into a third-party payment gateway, their collection and processing are governed by the applicable payment provider's terms and privacy practices.`,
      `Customers should never share payment OTPs, card PINs, UPI PINs or banking passwords with our employees, technicians or support personnel.`,
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Tracking Technologies",
    paragraphs: [
      `Our website may use cookies, local storage and similar technologies to support platform functionality, security and customer experience.`,
    ],
    groups: [
      {
        title: "Essential Cookies",
        items: [
          "Maintain authenticated user sessions.",
          "Support account security.",
          "Enable booking and website functionality.",
          "Remember necessary session information.",
        ],
      },
      {
        title: "Preference Cookies",
        items: [
          "Remember user preferences.",
          "Improve website navigation.",
          "Maintain selected interface settings.",
        ],
      },
      {
        title: "Analytics Cookies",
        items: [
          "Understand website usage patterns.",
          "Identify performance issues.",
          "Improve platform functionality.",
        ],
      },
      {
        title: "Marketing Cookies",
        items: [
          "Measure advertising campaign performance, where enabled.",
          "Support relevant promotional activities, subject to applicable consent requirements.",
        ],
      },
    ],
    closing: [
      `Non-essential cookies will be managed in accordance with applicable consent requirements. You may also control cookies through your browser settings.`,
      `Disabling essential cookies may affect certain website features, including account access and booking functionality.`,
    ],
  },
  {
    id: "information-sharing",
    title: "Sharing and Disclosure of Information",
    paragraphs: [
      `We may disclose personal information to authorised recipients where necessary for the purposes described in this policy.`,
    ],
    groups: [
      {
        title: "Automotive Service Personnel",
        items: [
          "Authorised mechanics and technicians.",
          "Workshop and service management personnel.",
          "Vehicle pickup and delivery personnel.",
          "Authorised spare parts suppliers, where necessary.",
        ],
      },
      {
        title: "Technology and Business Service Providers",
        items: [
          "Payment gateway providers.",
          "Cloud hosting and infrastructure providers.",
          "Email, SMS and communication service providers.",
          "Customer support and security service providers.",
          "Analytics providers, where applicable.",
        ],
      },
      {
        title: "Legal and Regulatory Authorities",
        items: [
          "Government or regulatory authorities where legally required.",
          "Courts and law enforcement agencies pursuant to lawful requests.",
          "Professional advisers where necessary for legal or compliance purposes.",
        ],
      },
    ],
    closing: [
      `Information sharing will be limited to what is reasonably necessary for the relevant purpose.`,
      `We require service providers processing personal data on our behalf to comply with applicable confidentiality, security and data protection obligations.`,
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    paragraphs: [
      `We are committed to implementing reasonable technical and organisational safeguards appropriate to the nature of the personal information we process.`,
      `Depending on the relevant systems and processing activities, these safeguards may include:`,
    ],
    bullets: [
      "Encrypted network communications.",
      "Secure authentication mechanisms.",
      "Role-based access controls.",
      "Restricted access to customer information.",
      "Security monitoring and access logging.",
      "Secure data storage and backup procedures.",
      "Software updates and vulnerability management.",
      "Employee confidentiality and security procedures.",
      "Security incident response processes.",
    ],
    closing: [
      `Although we take reasonable precautions, no electronic transmission or storage system can be guaranteed to be completely secure.`,
      `Where a personal data breach occurs, we will take appropriate response measures and provide notifications as required by applicable law.`,
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    paragraphs: [
      `We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, or as required or permitted by applicable law.`,
      `Retention periods may vary depending on the type of information and the purpose of processing.`,
    ],
    bullets: [
      "Account information necessary to maintain active customer accounts.",
      "Service records necessary for maintenance history and warranty support.",
      "Invoices and transaction records required for taxation and accounting.",
      "Complaint and dispute records necessary for resolution.",
      "Security logs necessary for fraud prevention and system protection.",
    ],
    closing: [
      `When personal information is no longer required, we will take appropriate steps to delete, anonymise or securely dispose of it, subject to applicable legal retention requirements.`,
    ],
  },
  {
    id: "user-rights",
    title: "Your Privacy Rights",
    paragraphs: [
      `Subject to applicable law and relevant exceptions, you may exercise rights relating to your personal data.`,
    ],
    groups: [
      {
        title: "Right to Access Information",
        items: [
          "Request applicable information about your personal data and its processing.",
        ],
      },
      {
        title: "Right to Correction",
        items: [
          "Request correction, completion or updating of inaccurate or incomplete personal data.",
        ],
      },
      {
        title: "Right to Erasure",
        items: [
          "Request deletion of personal data that is no longer necessary, subject to lawful retention requirements.",
        ],
      },
      {
        title: "Right to Withdraw Consent",
        items: [
          "Withdraw consent for processing where consent is the applicable basis.",
        ],
      },
      {
        title: "Right to Grievance Redressal",
        items: [
          "Submit complaints concerning the processing or protection of your personal data.",
        ],
      },
      {
        title: "Right to Nominate",
        items: [
          "Nominate another individual to exercise applicable rights in the event of death or incapacity, as provided by applicable law.",
        ],
      },
    ],
    closing: [
      `We may request reasonable identity verification before processing privacy-related requests to prevent unauthorised access to personal information.`,
      `Requests will be handled in accordance with applicable legal requirements and timelines.`,
    ],
  },
  {
    id: "account-deletion",
    title: "Account Deletion",
    paragraphs: [
      `Customers may request deletion of their Addior Mechanics account through available account settings or by contacting customer support.`,
      `Following verification, we will process the request and delete or anonymise personal information that is no longer necessary, subject to applicable legal requirements.`,
      `Certain records, including invoices, payment records, warranty documentation and dispute-related information, may be retained where necessary or legally required.`,
      `Deleting your account does not automatically cancel an existing service booking, outstanding payment obligation or ongoing warranty claim.`,
    ],
  },
  {
    id: "communications",
    title: "Service and Marketing Communications",
    paragraphs: [
      `We may communicate with customers through email, SMS, telephone, WhatsApp or other supported communication channels.`,
    ],
    groups: [
      {
        title: "Service-Related Communications",
        items: [
          "Account verification and authentication.",
          "Booking confirmations.",
          "Appointment reminders.",
          "Vehicle pickup and delivery updates.",
          "Service progress notifications.",
          "Repair approval requests.",
          "Payment confirmations and invoices.",
          "Warranty and customer support communications.",
        ],
      },
      {
        title: "Promotional Communications",
        items: [
          "Special offers and discounts.",
          "New service announcements.",
          "Seasonal maintenance campaigns.",
          "Customer loyalty programmes, where available.",
        ],
      },
    ],
    closing: [
      `Promotional communications will be sent in accordance with applicable consent requirements.`,
      `You may opt out of promotional communications through available unsubscribe mechanisms or by contacting customer support.`,
      `Opting out of promotional communications will not necessarily prevent essential communications relating to active bookings, account security or requested services.`,
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    paragraphs: [
      `Our independent account registration and automotive booking services are intended for individuals aged 18 years or older.`,
      `We do not knowingly collect children's personal data through independent account registration.`,
      `Where processing children's personal data is necessary and legally permitted, we will comply with applicable parental consent and child data protection requirements.`,
      `If you believe that a child has provided personal information without the required authorisation, please contact us.`,
    ],
  },
  {
    id: "international-transfers",
    title: "Data Storage and International Transfers",
    paragraphs: [
      `Personal information may be processed or stored using infrastructure operated by Addior Mechanics or its authorised technology service providers.`,
      `Where personal data is transferred outside India, such transfers will be subject to applicable legal requirements, restrictions and appropriate safeguards.`,
      `We will comply with applicable government restrictions concerning the transfer of personal data to other countries or territories.`,
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Websites and Services",
    paragraphs: [
      `Our platform may contain links to external websites or integrate services operated by third parties, including payment gateways, communication services and mapping providers.`,
      `Third-party services may operate under their own privacy policies and terms of service.`,
      `We encourage customers to review the applicable privacy policies before providing information directly to third-party platforms.`,
      `Nothing in this section limits our responsibilities for personal data processed on our behalf under applicable law.`,
    ],
  },
  {
    id: "legal-compliance",
    title: "Legal and Regulatory Compliance",
    paragraphs: [
      `Addior Mechanics seeks to process personal information in accordance with applicable Indian data protection, information technology, consumer protection and other relevant laws.`,
      `This includes applicable provisions of the Digital Personal Data Protection Act, 2023, and associated rules as they come into force.`,
      `Where any provision of this Privacy Policy conflicts with mandatory legal requirements, the applicable legal requirements shall prevail.`,
    ],
  },
  {
    id: "policy-changes",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      `We may update this Privacy Policy periodically to reflect changes in our business operations, technology, processing activities or legal obligations.`,
      `The updated policy will be published on this page with a revised effective date.`,
      `Where required by applicable law, we will provide additional notice or obtain fresh consent before introducing material changes to personal data processing.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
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

          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-3 text-sm text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Privacy Policy</span>
          </nav>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Privacy & Data Protection
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Privacy <span className="text-red-500">Policy</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            Your privacy matters to us. Learn how Addior
            Mechanics collects, uses, manages and protects
            your personal information and vehicle data.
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

      {/* Privacy Highlights */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              number: "01",
              title: "Data Protection",
              description:
                "Responsible handling of personal information.",
            },
            {
              number: "02",
              title: "Secure Transactions",
              description:
                "Payment information handled through authorised channels.",
            },
            {
              number: "03",
              title: "Transparency",
              description:
                "Clear information about how your data is used.",
            },
            {
              number: "04",
              title: "Privacy Rights",
              description:
                "Access, correction and applicable deletion rights.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="text-sm font-bold text-red-600">
                {item.number}
              </span>

              <h2 className="mt-3 font-bold text-slate-900">
                {item.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-12 lg:py-16">

        <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">

          {/* Desktop Sidebar */}
          <aside className="sticky top-28 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:block">

            <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-500">
              Table of Contents
            </h2>

            <nav
              aria-label="Privacy policy contents"
              className="max-h-[65vh] space-y-1 overflow-y-auto pr-2"
            >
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
                className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-red-50 hover:text-red-600"
              >
                <span className="text-xs font-semibold text-slate-400">
                  {sections.length + 1}
                </span>
                Contact & Grievances
              </a>
            </nav>
          </aside>

          {/* Mobile Navigation */}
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

              <a
                href="#contact"
                className="block text-sm text-slate-600"
              >
                {sections.length + 1}. Contact & Grievances
              </a>
            </nav>
          </details>

          {/* Privacy Policy Document */}
          <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 bg-slate-50 p-6 md:p-8">
              <h2 className="text-xl font-bold">
                Our Commitment to Your Privacy
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Addior Mechanics is committed to responsible
                data handling and transparency. This Privacy
                Policy explains what information we collect,
                why we collect it and the choices available
                to you regarding your personal data.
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

                    {/* Paragraphs */}
                    {section.paragraphs.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-sm leading-7 text-slate-600 md:text-base md:leading-8"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {/* Bullet Points */}
                    {"bullets" in section &&
                      section.bullets && (
                        <ul className="space-y-3 rounded-xl bg-slate-50 p-5">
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

                    {/* Grouped Information */}
                    {"groups" in section &&
                      section.groups && (
                        <div className="space-y-4">
                          {section.groups.map((group, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-slate-200 bg-slate-50 p-5 md:p-6"
                            >
                              <h3 className="mb-4 font-bold text-slate-900">
                                {group.title}
                              </h3>

                              <ul className="space-y-3">
                                {group.items.map((item, j) => (
                                  <li
                                    key={j}
                                    className="flex items-start gap-3 text-sm leading-7 text-slate-600 md:text-base"
                                  >
                                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                    {/* Closing Paragraphs */}
                    {"closing" in section &&
                      section.closing &&
                      section.closing.map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-sm leading-7 text-slate-600 md:text-base md:leading-8"
                        >
                          {paragraph}
                        </p>
                      ))}

                  </div>
                </section>
              ))}

              {/* Contact and Grievance Section */}
              <section
                id="contact"
                className="scroll-mt-32 py-10"
              >

                <div className="mb-5 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                    {sections.length + 1}
                  </span>

                  <h2 className="pt-1 text-xl font-bold md:text-2xl">
                    Contact & Grievance Redressal
                  </h2>
                </div>

                <p className="mb-6 leading-7 text-slate-600">
                  If you have questions about this Privacy
                  Policy, wish to exercise your privacy
                  rights, request account deletion or raise
                  a concern regarding your personal data,
                  please contact us using the details below.
                </p>

                <div className="rounded-2xl bg-slate-950 p-6 text-white md:p-8">

                  <h3 className="text-xl font-bold">
                    Addior Mechanics
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Privacy & Customer Support
                  </p>

                  <div className="mt-6 space-y-5 text-sm">

                    <div>
                      <p className="text-slate-400">
                        Registered Legal Entity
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
                        href="tel:18002098800"
                        className="mt-1 inline-block hover:text-red-400"
                      >
                        1800-209-8800
                      </a>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Privacy Enquiries
                      </p>
                      <p className="mt-1">
                        [Official privacy or support email]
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
                        Grievance Officer / Privacy Contact
                      </p>
                      <p className="mt-1">
                        [Name and designation]
                      </p>
                      <p className="mt-1">
                        [Official contact details]
                      </p>
                    </div>

                  </div>
                </div>

                <p className="mt-6 text-sm leading-7 text-slate-600">
                  If your grievance remains unresolved,
                  you may pursue further remedies before
                  the appropriate authority in accordance
                  with applicable law.
                </p>

              </section>
            </div>

            {/* Footer Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 p-6 md:p-8">

              <p className="text-xs text-slate-500">
                © {new Date().getFullYear()} Addior Mechanics.
                All rights reserved.
              </p>

              <div className="flex flex-wrap gap-3">

                <Link
                  href="/terms-of-service"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-500 hover:text-red-600"
                >
                  Terms of Service
                </Link>

                <Link
                  href="/"
                  className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
                >
                  ← Back to Home
                </Link>

              </div>
            </div>

          </article>
        </div>
      </div>
    </main>
  );
}
