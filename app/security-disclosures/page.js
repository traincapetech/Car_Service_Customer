
import Link from "next/link";

export const metadata = {
  title:
    "Security Disclosures & Responsible Vulnerability Disclosure | Addior Mechanics",
  description:
    "Learn about Addior Mechanics' approach to account security, payment security, data protection, responsible vulnerability reporting and security incident management.",
  alternates: {
    canonical:
      "https://www.addiormechanics.com/security-disclosures",
  },
};

const securityEmail = "[Official security email]";
const supportEmail = "[Official support email]";
const effectiveDate = "[Insert effective date]";

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      `At Addior Mechanics ("Addior Mechanics", "we", "us", or "our"), we recognise the importance of protecting customer information, digital services, vehicle-related records and online transactions.`,
      `This Security Disclosures and Responsible Vulnerability Disclosure Policy explains our approach to security, customer responsibilities, vulnerability reporting and the handling of reported security concerns.`,
      `This policy applies to our website, customer portal, authorised digital services and other systems expressly identified as being within the scope of this policy.`,
      `This policy should be read together with our Privacy Policy and Terms of Service.`,
    ],
  },
  {
    id: "security-commitment",
    title: "Our Security Commitment",
    paragraphs: [
      `Addior Mechanics aims to maintain an appropriate level of security for its digital services, taking into consideration the nature of the information processed, operational requirements and applicable legal obligations.`,
      `Our security objectives include protecting information against unauthorised access, inappropriate disclosure, alteration, loss and misuse.`,
    ],
    bullets: [
      "Protecting customer and vehicle-related information.",
      "Promoting responsible account management.",
      "Reducing risks associated with unauthorised access.",
      "Supporting secure handling of online transactions.",
      "Reviewing reported security vulnerabilities.",
      "Responding appropriately to identified security incidents.",
      "Improving security practices as risks and technologies evolve.",
    ],
    closing: [
      `No internet-based platform can guarantee absolute security. Customers and security researchers are encouraged to report suspected security concerns through the appropriate channels.`,
    ],
  },
  {
    id: "account-security",
    title: "Customer Account Security",
    paragraphs: [
      `Customers are responsible for maintaining the confidentiality of their account credentials and taking reasonable precautions to prevent unauthorised access.`,
      `Customers should immediately report suspected account compromise, unauthorised bookings or suspicious account activity.`,
    ],
    bullets: [
      "Use a strong and unique password for your account.",
      "Avoid using passwords shared with other websites.",
      "Do not share login credentials with unauthorised individuals.",
      "Keep registered email addresses and phone numbers updated.",
      "Sign out after using shared or public devices.",
      "Use additional authentication options where available.",
      "Avoid saving passwords on untrusted devices.",
      "Report suspicious login activity promptly.",
    ],
    closing: [
      `Addior Mechanics may take proportionate protective action where there is a reasonable indication that an account has been compromised, subject to applicable law.`,
    ],
  },
  {
    id: "payment-security",
    title: "Payment and Transaction Security",
    paragraphs: [
      `Online payments may be facilitated through authorised third-party payment service providers, depending on the payment methods available on our platform.`,
      `Payment-related information will be handled in accordance with applicable legal requirements, our Privacy Policy and the relevant payment provider's terms.`,
      `Customers should complete payments only through official payment channels communicated by Addior Mechanics.`,
    ],
    bullets: [
      "Verify the booking reference and payable amount before payment.",
      "Do not disclose your UPI PIN, card PIN or banking password.",
      "Never share payment authentication OTPs with support personnel.",
      "Avoid payment links received from unknown or unverified sources.",
      "Verify the recipient before completing a bank transfer or UPI payment.",
      "Retain transaction references and payment confirmations.",
      "Report suspected fraudulent or unauthorised transactions promptly.",
    ],
    closing: [
      `Addior Mechanics does not require customers to disclose confidential banking authentication credentials to customer support representatives.`,
      `Payment disputes, duplicate transactions and eligible refunds will be handled in accordance with our Cancellation & Refund Policy and applicable payment provider procedures.`,
    ],
  },
  {
    id: "data-protection",
    title: "Customer Data Protection",
    paragraphs: [
      `Addior Mechanics may process personal information necessary to provide automotive services, manage customer accounts, facilitate bookings and communicate with customers.`,
      `The nature and purpose of information processing are described in our Privacy Policy.`,
    ],
    bullets: [
      "Customer names and contact information.",
      "Account and authentication-related information.",
      "Vehicle registration and vehicle identification details.",
      "Service bookings and maintenance records.",
      "Vehicle pickup and delivery information.",
      "Invoices and relevant transaction references.",
      "Customer support and complaint records.",
    ],
    closing: [
      `Access to personal information should be limited to legitimate business and operational purposes.`,
      `Personal information will be handled in accordance with applicable Indian data protection requirements and our published Privacy Policy.`,
    ],
  },
  {
    id: "vehicle-information",
    title: "Vehicle Information and Service Records",
    paragraphs: [
      `Vehicle-related information may include registration numbers, vehicle identification details, maintenance history, inspection reports, photographs and service documentation.`,
      `Such information may be used to facilitate authorised automotive services, customer support, warranty assessment and related operational activities.`,
      `Customers should report any suspected unauthorised access to their vehicle records, service history or booking information.`,
      `Vehicle information must not be accessed, collected or disclosed by security researchers beyond what is strictly necessary and expressly authorised for vulnerability verification.`,
    ],
  },
  {
    id: "communications",
    title: "Official Communications and Fraud Prevention",
    paragraphs: [
      `Customers should exercise caution when receiving communications claiming to represent Addior Mechanics.`,
      `Fraudulent communications may attempt to obtain account credentials, payment information or personal details.`,
    ],
    bullets: [
      "Verify unexpected payment requests through official channels.",
      "Avoid opening suspicious links or attachments.",
      "Do not disclose passwords or authentication codes.",
      "Be cautious of unexpected refund or cashback offers.",
      "Report suspected impersonation of Addior Mechanics personnel.",
      "Verify changes to payment instructions before transferring funds.",
    ],
    closing: [
      `If you suspect that a communication is fraudulent, discontinue the interaction and contact Addior Mechanics through a verified support channel.`,
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Services and Integrations",
    paragraphs: [
      `Our digital services may interact with third-party providers for functions such as payment processing, communications, hosting, analytics or other operational requirements.`,
      `Third-party services may be governed by their own security practices, privacy policies and contractual conditions.`,
      `Security researchers must not test third-party infrastructure or integrations without obtaining appropriate authorisation from the relevant service provider.`,
      `Where a reported vulnerability involves a third-party service, Addior Mechanics may coordinate with the relevant provider as appropriate.`,
    ],
  },
  {
    id: "responsible-disclosure",
    title: "Responsible Vulnerability Disclosure",
    paragraphs: [
      `Addior Mechanics welcomes good-faith reports of potential security vulnerabilities affecting its digital services.`,
      `Responsible vulnerability disclosure enables organisations to identify, assess and address security weaknesses while reducing potential harm to customers and systems.`,
      `Researchers are encouraged to report suspected vulnerabilities privately through the designated security reporting channel.`,
      `This policy does not constitute unrestricted permission to perform penetration testing, exploit vulnerabilities or access systems without authorisation.`,
      `Active security testing requires prior written authorisation from Addior Mechanics.`,
    ],
  },
  {
    id: "testing-scope",
    title: "Security Testing Scope and Authorisation",
    paragraphs: [
      `The following website is the primary public-facing platform associated with this disclosure policy:`,
      `https://www.addiormechanics.com/`,
      `Identifying this website does not independently authorise active security testing.`,
      `Any permitted security testing must remain within the systems, methods, accounts and conditions expressly identified in written authorisation.`,
    ],
    groups: [
      {
        title: "Potentially Authorised Systems",
        items: [
          "Public-facing website functionality.",
          "Customer-facing application functionality.",
          "Designated test accounts or environments.",
          "Specific APIs expressly approved for testing.",
          "Other systems explicitly included in written authorisation.",
        ],
      },
      {
        title: "Systems Not Automatically Authorised",
        items: [
          "Production databases and internal infrastructure.",
          "Administrative and employee-only systems.",
          "Third-party payment gateways.",
          "Hosting provider infrastructure.",
          "External communication and authentication services.",
          "Partner workshop systems.",
          "Subdomains not expressly included in the approved scope.",
        ],
      },
    ],
    closing: [
      `If the scope of a proposed security activity is unclear, researchers must obtain clarification before proceeding.`,
    ],
  },
  {
    id: "reportable-vulnerabilities",
    title: "Reportable Security Vulnerabilities",
    paragraphs: [
      `Researchers may report suspected vulnerabilities that could reasonably affect the confidentiality, integrity or availability of Addior Mechanics' digital services.`,
      `The following categories are examples of potentially relevant security concerns. They are not authorisation to exploit or actively test these issues.`,
    ],
    bullets: [
      "Authentication or session management weaknesses.",
      "Broken access control and unauthorised data exposure.",
      "Account takeover vulnerabilities.",
      "Insecure direct object references (IDOR).",
      "Cross-site scripting (XSS).",
      "Cross-site request forgery (CSRF).",
      "SQL or NoSQL injection vulnerabilities.",
      "Server-side request forgery (SSRF).",
      "Insecure file upload functionality.",
      "Exposure of sensitive credentials or configuration information.",
      "Privilege escalation vulnerabilities.",
      "Payment or booking integrity weaknesses.",
      "Unauthorised access to vehicle or service records.",
      "Other vulnerabilities with a demonstrable security impact.",
    ],
    closing: [
      `Researchers should report suspected vulnerabilities without accessing unrelated information or causing operational disruption.`,
    ],
  },
  {
    id: "prohibited-testing",
    title: "Prohibited Security Testing Activities",
    paragraphs: [
      `Security research must not compromise customer privacy, disrupt business operations or cause damage to Addior Mechanics or third-party systems.`,
      `Unless separately and expressly authorised in writing, the following activities are prohibited:`,
    ],
    bullets: [
      "Denial-of-service or distributed denial-of-service attacks.",
      "High-volume automated scanning or resource exhaustion.",
      "Brute-force attacks and credential stuffing.",
      "Password spraying or unauthorised account access.",
      "Social engineering, phishing or impersonation.",
      "Accessing or modifying customer accounts without consent.",
      "Downloading, copying or extracting personal information.",
      "Accessing confidential business or employee records.",
      "Installing malware, backdoors or persistent access mechanisms.",
      "Executing destructive commands or modifying production data.",
      "Manipulating real bookings, payments, refunds or invoices.",
      "Creating fraudulent transactions or financial losses.",
      "Testing physical security or workshop infrastructure.",
      "Testing third-party systems without their authorisation.",
      "Publicly exposing credentials or sensitive vulnerability details.",
      "Extortion, coercion or demands made in exchange for withholding disclosure.",
    ],
    closing: [
      `Researchers must stop testing immediately if they encounter sensitive information, unexpected system access or any indication that their activity could cause harm.`,
    ],
  },
  {
    id: "researcher-guidelines",
    title: "Good-Faith Security Research Guidelines",
    paragraphs: [
      `Where security testing has been expressly authorised, researchers are expected to conduct their activities responsibly and within the agreed scope.`,
    ],
    bullets: [
      "Obtain written authorisation before active security testing.",
      "Use only designated or personally controlled test accounts.",
      "Perform the minimum verification necessary.",
      "Avoid accessing information belonging to other customers.",
      "Do not alter, delete or transfer production information.",
      "Avoid disrupting services or affecting platform availability.",
      "Protect confidential information encountered during research.",
      "Report suspected vulnerabilities privately.",
      "Stop immediately if testing creates an unexpected risk.",
      "Cooperate reasonably during vulnerability assessment.",
    ],
    closing: [
      `Researchers should not attempt to demonstrate maximum possible impact where a limited, non-destructive demonstration is sufficient.`,
    ],
  },
  {
    id: "sensitive-data",
    title: "Accidental Discovery of Sensitive Information",
    paragraphs: [
      `If a researcher accidentally encounters personal information, confidential records, credentials or other sensitive material, the researcher must immediately stop the activity that caused the exposure.`,
    ],
    bullets: [
      "Do not access additional records.",
      "Do not download or retain unnecessary information.",
      "Do not use exposed credentials.",
      "Do not modify or delete the affected information.",
      "Do not share sensitive material publicly or with unauthorised parties.",
      "Report the exposure through the designated security channel.",
      "Redact sensitive information from supporting evidence.",
    ],
    closing: [
      `Any retained evidence should be limited to what is reasonably necessary to explain the issue and handled in accordance with applicable law and agreed reporting arrangements.`,
    ],
  },
  {
    id: "reporting-process",
    title: "How to Report a Security Vulnerability",
    paragraphs: [
      `Suspected security vulnerabilities should be reported through the designated security contact provided in this policy.`,
      `A clear and accurate report assists with efficient verification, prioritisation and remediation.`,
    ],
    bullets: [
      "A concise vulnerability title.",
      "The affected website, page or application feature.",
      "A description of the suspected vulnerability.",
      "Relevant technical observations.",
      "Minimal, non-destructive reproduction information.",
      "The potential security impact.",
      "Redacted screenshots or supporting evidence, where appropriate.",
      "The date on which the issue was discovered.",
      "Details of any prior authorisation for security testing.",
      "A contact method for follow-up communication.",
    ],
    closing: [
      `Do not include passwords, authentication tokens, full payment card details or unnecessary customer information in your report.`,
      `Where sensitive technical evidence must be exchanged, request an appropriate secure communication method before transmitting it.`,
    ],
  },
  {
    id: "report-assessment",
    title: "Vulnerability Assessment and Prioritisation",
    paragraphs: [
      `Reported vulnerabilities may be reviewed to determine their validity, affected systems, potential impact and appropriate response.`,
      `Assessment may include reviewing the supplied evidence, reproducing the issue in an appropriate environment and consulting relevant technical personnel.`,
    ],
    bullets: [
      "Potential exposure of personal or confidential information.",
      "Impact on authentication and account access.",
      "Impact on booking, payment or transaction integrity.",
      "Potential effect on system availability.",
      "Likelihood and conditions of exploitation.",
      "Number and nature of potentially affected users.",
      "Availability of appropriate mitigation measures.",
    ],
    closing: [
      `The priority assigned to a report will depend on its verified technical impact and surrounding circumstances.`,
    ],
  },
  {
    id: "severity-classification",
    title: "Security Severity Classification",
    paragraphs: [
      `The following categories illustrate how reported vulnerabilities may be prioritised. They do not represent a guaranteed remediation schedule or an implemented automated classification system.`,
    ],
    groups: [
      {
        title: "Critical Severity",
        items: [
          "Potential widespread compromise of sensitive information.",
          "Potential compromise of core systems or privileged functionality.",
          "Severe impact on essential business operations.",
        ],
      },
      {
        title: "High Severity",
        items: [
          "Significant unauthorised account or information access.",
          "Material privilege escalation.",
          "Substantial impact on payment or booking integrity.",
        ],
      },
      {
        title: "Medium Severity",
        items: [
          "Security weaknesses with meaningful but limited impact.",
          "Issues requiring additional conditions or user interaction.",
        ],
      },
      {
        title: "Low Severity",
        items: [
          "Limited security impact.",
          "Security improvement opportunities with restricted exploitability.",
        ],
      },
    ],
    closing: [
      `Final severity depends on verified circumstances rather than the vulnerability category alone.`,
    ],
  },
  {
    id: "incident-response",
    title: "Security Incident Response",
    paragraphs: [
      `Where a reported issue indicates a potential security incident, Addior Mechanics will assess the circumstances and determine appropriate response measures.`,
      `Depending on the nature and severity of the incident, response activities may include:`,
    ],
    bullets: [
      "Initial review and incident identification.",
      "Assessment of affected systems and information.",
      "Containment of identified security risks.",
      "Preservation of relevant evidence.",
      "Investigation of the underlying cause.",
      "Implementation of appropriate corrective measures.",
      "Recovery and verification of affected services.",
      "Communication with relevant stakeholders.",
      "Notification to affected individuals or authorities where legally required.",
      "Review of lessons learned and potential improvements.",
    ],
    closing: [
      `Incident response activities will be determined by the circumstances of the incident and applicable legal and regulatory obligations.`,
    ],
  },
  {
    id: "remediation",
    title: "Vulnerability Remediation",
    paragraphs: [
      `Where a reported vulnerability is verified, Addior Mechanics will determine an appropriate remediation or mitigation approach based on its technical impact and operational circumstances.`,
      `Corrective measures may include application updates, configuration changes, access restrictions, dependency updates or other appropriate technical and organisational actions.`,
      `Temporary protective measures may be considered while a permanent resolution is being evaluated.`,
      `Remediation priorities and expected resolution information may be communicated to the reporting researcher where appropriate.`,
      `This policy does not establish a fixed remediation deadline. Applicable statutory reporting and response obligations remain unaffected.`,
    ],
  },
  {
    id: "disclosure-coordination",
    title: "Coordinated Vulnerability Disclosure",
    paragraphs: [
      `Researchers are encouraged to coordinate disclosure with Addior Mechanics to reduce the risk of harm to customers and affected systems.`,
      `Researchers should allow a reasonable opportunity for assessment and remediation before publishing technical details that could enable exploitation.`,
      `Where public disclosure is being considered, researchers are encouraged to discuss the proposed timing and content with Addior Mechanics.`,
      `Public disclosures should not contain personal information, confidential credentials or unnecessary details that could expose customers to harm.`,
      `Nothing in this policy prevents lawful reporting to competent authorities or restricts legally protected disclosures.`,
    ],
  },
  {
    id: "researcher-protection",
    title: "Good-Faith Research and Legal Considerations",
    paragraphs: [
      `Addior Mechanics recognises the value of responsible security research and encourages constructive communication with individuals who report potential vulnerabilities in good faith.`,
      `Security research must comply with applicable laws and any written authorisation governing the research activity.`,
      `This policy does not grant immunity from legal liability, waive third-party rights or authorise activities outside the agreed testing scope.`,
      `Researchers should seek clarification before undertaking any activity that may exceed the permitted scope.`,
    ],
  },
  {
    id: "bug-bounty",
    title: "Bug Bounty and Financial Rewards",
    paragraphs: [
      `Submission of a vulnerability report does not automatically create an entitlement to financial compensation, a reward or public recognition.`,
      `Any bug bounty programme, reward arrangement or researcher recognition initiative will be governed by separately published or expressly agreed terms.`,
      `Researchers must not demand payment as a condition for withholding confidential vulnerability information or preventing harmful activity.`,
    ],
  },
  {
    id: "report-confidentiality",
    title: "Confidentiality of Security Reports",
    paragraphs: [
      `Security reports may contain confidential technical information that requires appropriate handling.`,
      `Information supplied in a vulnerability report may be shared with relevant technical personnel, authorised service providers or competent authorities where reasonably necessary for investigation, remediation or legal compliance.`,
      `Researchers should avoid including unnecessary personal information in their reports.`,
      `Personal information associated with security reports will be handled in accordance with applicable legal requirements and our Privacy Policy.`,
    ],
  },
  {
    id: "customer-notification",
    title: "Security Incident Notifications",
    paragraphs: [
      `Where a security incident affects customer information or digital services, Addior Mechanics will assess applicable notification requirements.`,
      `Notifications may be provided to affected individuals, relevant service providers or competent authorities where required or otherwise appropriate.`,
      `Depending on the circumstances, customer notifications may include information about the incident, potential impact and recommended protective actions.`,
      `Notification timing and content will be determined in accordance with applicable legal obligations and verified incident information.`,
    ],
  },
  {
    id: "security-limitations",
    title: "Security Limitations and Transparency",
    paragraphs: [
      `Security risks evolve continuously, and no digital service can guarantee complete protection against every possible vulnerability or threat.`,
      `This policy describes security objectives, customer guidance and proposed reporting procedures. It does not independently certify the implementation of any particular technical security control.`,
      `References to security practices must not be interpreted as claims of ISO certification, SOC 2 compliance, PCI DSS certification or other independent security accreditation unless separately verified and expressly published.`,
      `Nothing in this section excludes responsibilities or liabilities that cannot lawfully be excluded.`,
    ],
  },
  {
    id: "applicable-law",
    title: "Applicable Laws and Regulatory Requirements",
    paragraphs: [
      `This policy is governed by the applicable laws of India.`,
      `Security activities and personal information processing must comply with applicable provisions of Indian information technology, cybersecurity, data protection and consumer protection laws.`,
      `Where applicable, relevant obligations may arise under the Information Technology Act, 2000, the Digital Personal Data Protection Act, 2023, applicable rules and directions issued by competent authorities.`,
      `Nothing in this policy overrides mandatory legal obligations or restricts lawful reporting to competent regulatory or law enforcement authorities.`,
    ],
  },
  {
    id: "policy-updates",
    title: "Changes to This Security Policy",
    paragraphs: [
      `Addior Mechanics may update this policy to reflect changes in its digital services, security practices, vulnerability reporting procedures or applicable legal requirements.`,
      `Updated versions will be published on this page with a revised effective date.`,
      `Researchers should review the current policy and obtain appropriate authorisation before undertaking security testing.`,
    ],
  },
];

const highlights = [
  {
    number: "01",
    title: "Account Protection",
    description:
      "Responsible account management and customer security guidance.",
  },
  {
    number: "02",
    title: "Payment Safety",
    description:
      "Guidance for identifying and preventing fraudulent transactions.",
  },
  {
    number: "03",
    title: "Responsible Disclosure",
    description:
      "A dedicated process for reporting suspected security vulnerabilities.",
  },
  {
    number: "04",
    title: "Incident Management",
    description:
      "Risk-based assessment and appropriate security incident response.",
  },
];

const disclosureSteps = [
  {
    title: "Identify",
    description:
      "Recognise a suspected security issue without causing harm.",
  },
  {
    title: "Report",
    description:
      "Submit relevant information privately through the security contact.",
  },
  {
    title: "Assessment",
    description:
      "The reported issue is reviewed and its potential impact assessed.",
  },
  {
    title: "Resolution",
    description:
      "Appropriate mitigation, remediation and disclosure are coordinated.",
  },
];

export default function SecurityDisclosuresPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950">

        <div
          aria-hidden="true"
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
            className="mb-8 flex flex-wrap items-center gap-3 text-sm text-slate-400"
          >
            <Link
              href="/"
              className="transition hover:text-white"
            >
              Home
            </Link>

            <span>/</span>

            <span
              aria-current="page"
              className="text-white"
            >
              Security Disclosures
            </span>
          </nav>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">

            <span className="h-2 w-2 rounded-full bg-red-500" />

            <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Security & Digital Trust
            </span>

          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Security{" "}
            <span className="text-red-500">
              Disclosures
            </span>
          </h1>

          <h2 className="mt-4 text-xl font-medium text-slate-300 md:text-2xl">
            Responsible Vulnerability Disclosure Policy
          </h2>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-400 md:text-lg">
            Learn about our approach to account security,
            payment safety, customer data protection,
            responsible security research and vulnerability
            reporting.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">

            <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2">
              Effective Date: {effectiveDate}
            </span>

            <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2">
              Version 1.0
            </span>

          </div>

          <a
            href="#reporting-process"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Report a Security Vulnerability
          </a>

        </div>
      </section>

      {/* Security Highlights */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-12">

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {highlights.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none"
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

      {/* Security Reporting Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-12">

        <div className="overflow-hidden rounded-2xl bg-slate-950 p-8 text-white md:p-10">

          <div className="grid items-center gap-8 md:grid-cols-[160px_minmax(0,1fr)]">

            <div className="flex justify-center md:border-r md:border-white/10 md:pr-8">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-24 w-24 text-red-500"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11" />
                <path d="m9 12 2 2 4-4" />
              </svg>

            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-red-400">
                Responsible Disclosure
              </span>

              <h2 className="mt-3 text-2xl font-bold md:text-3xl">
                Found a Security Vulnerability?
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
                If you believe you have identified a
                security weakness affecting Addior Mechanics,
                we encourage you to report it privately
                through our designated security contact.
                Please avoid accessing sensitive information
                or performing unauthorised security testing.
              </p>

              <a
                href="#security-contact"
                className="mt-6 inline-flex rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                View Security Contact
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Responsible Disclosure Process */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-12">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

          <h2 className="text-2xl font-bold tracking-tight">
            Responsible Disclosure Process
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            A coordinated approach to reporting and
            addressing potential security concerns.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {disclosureSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-xl border border-slate-100 bg-slate-50 p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-lg font-bold text-white">
                  {index + 1}
                </span>

                <h3 className="mt-4 font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}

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

            <nav
              aria-label="Security policy contents"
              className="max-h-[65vh] space-y-1 overflow-y-auto pr-2"
            >
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-red-50 hover:text-red-600"
                >
                  <span className="shrink-0 text-xs font-semibold text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{section.title}</span>
                </a>
              ))}

              <a
                href="#security-contact"
                className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-red-50 hover:text-red-600"
              >
                <span className="text-xs font-semibold text-slate-400">
                  {sections.length + 1}
                </span>

                Security Contact
              </a>

            </nav>

            <div className="mt-6 border-t border-slate-200 pt-5">

              <p className="text-xs leading-5 text-slate-500">
                Have a security concern?
              </p>

              <a
                href="#security-contact"
                className="mt-3 block rounded-lg bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Report Security Issue
              </a>

            </div>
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

              <a
                href="#security-contact"
                className="block text-sm text-slate-600 hover:text-red-600"
              >
                {sections.length + 1}. Security Contact
              </a>

            </nav>
          </details>

          {/* Policy Document */}
          <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Introduction */}
            <div className="border-b border-slate-200 bg-slate-50 p-6 md:p-8">

              <h2 className="text-xl font-bold">
                Our Commitment to Digital Trust
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Addior Mechanics recognises that responsible
                handling of customer information and security
                concerns is an important part of delivering
                reliable digital automotive services.
                This policy provides guidance for customers,
                security researchers and other stakeholders.
              </p>

            </div>

            {/* Important Authorisation Notice */}
            <div className="mx-6 mt-8 rounded-xl border border-red-200 bg-red-50 p-5 md:mx-10">

              <h3 className="font-bold text-red-800">
                Important Security Research Notice
              </h3>

              <p className="mt-2 text-sm leading-7 text-red-900">
                This policy welcomes responsible security
                reports but does not grant unrestricted
                permission to conduct penetration testing.
                Active security testing requires prior
                written authorisation from Addior Mechanics.
              </p>

            </div>

            {/* Policy Sections */}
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
                        className="break-words text-sm leading-7 text-slate-600 md:text-base md:leading-8"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {/* Bullet Points */}
                    {section.bullets && (
                      <ul className="space-y-3 rounded-xl bg-slate-50 p-5">

                        {section.bullets.map((bullet, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm leading-7 text-slate-600 md:text-base"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"
                            />

                            <span>{bullet}</span>
                          </li>
                        ))}

                      </ul>
                    )}

                    {/* Grouped Content */}
                    {section.groups && (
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
                                  <span
                                    aria-hidden="true"
                                    className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"
                                  />

                                  <span>{item}</span>
                                </li>
                              ))}

                            </ul>
                          </div>
                        ))}

                      </div>
                    )}

                    {/* Closing Paragraphs */}
                    {section.closing?.map((paragraph, i) => (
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

              {/* Security Contact */}
              <section
                id="security-contact"
                className="scroll-mt-32 py-10"
              >

                <div className="mb-5 flex items-start gap-4">

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                    {sections.length + 1}
                  </span>

                  <h2 className="pt-1 text-xl font-bold md:text-2xl">
                    Security Contact & Reporting Channels
                  </h2>

                </div>

                <p className="mb-6 leading-7 text-slate-600">
                  For suspected security vulnerabilities,
                  unauthorised account access, potential
                  information exposure or other security
                  concerns, please use the appropriate
                  contact channel below.
                </p>

                <div className="rounded-2xl bg-slate-950 p-6 text-white md:p-8">

                  <h3 className="text-xl font-bold">
                    Addior Mechanics
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Security & Responsible Disclosure
                  </p>

                  <div className="mt-6 grid gap-6 text-sm sm:grid-cols-2">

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
                        Security Reporting Email
                      </p>

                      <p className="mt-1 break-all">
                        {securityEmail}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Customer Support Email
                      </p>

                      <p className="mt-1 break-all">
                        {supportEmail}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Security Contact Person
                      </p>

                      <p className="mt-1">
                        [Designated security contact]
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Grievance Officer
                      </p>

                      <p className="mt-1">
                        [Name and contact details]
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-slate-400">
                        Registered Office
                      </p>

                      <p className="mt-1">
                        [Registered office address]
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-slate-400">
                        Security.txt
                      </p>

                      <a
                        href="/.well-known/security.txt"
                        className="mt-1 inline-block break-all text-red-400 hover:text-red-300"
                      >
                        /.well-known/security.txt
                      </a>
                    </div>

                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">

                    <p className="text-sm leading-6 text-slate-400">
                      Suggested email subject:
                    </p>

                    <p className="mt-2 break-words rounded-lg border border-white/10 bg-white/5 p-4 font-mono text-sm">
                      [Security Report] - Vulnerability Title
                    </p>

                  </div>
                </div>

                <p className="mt-6 text-sm leading-7 text-slate-600">
                  Please do not submit sensitive security
                  reports through public reviews, social
                  media comments or other publicly accessible
                  communication channels.
                </p>

              </section>
            </div>

            {/* Related Legal Policies */}
            <div className="border-t border-slate-200 bg-slate-50 p-6 md:p-8">

              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
                Related Policies
              </h3>

              <div className="flex flex-wrap gap-3">

                <Link
                  href="/terms-of-service"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-500 hover:text-red-600"
                >
                  Terms of Service
                </Link>

                <Link
                  href="/privacy-policy"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-500 hover:text-red-600"
                >
                  Privacy Policy
                </Link>

                <Link
                  href="/refund-policy"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-500 hover:text-red-600"
                >
                  Cancellation & Refund Policy
                </Link>

                <Link
                  href="/warranty-policy"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-500 hover:text-red-600"
                >
                  Service Warranty Policy
                </Link>

                <Link
                  href="/"
                  className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
                >
                  ← Back to Home
                </Link>

              </div>

              <p className="mt-6 text-xs text-slate-500">
                © {new Date().getFullYear()} Addior Mechanics.
                All rights reserved.
              </p>

            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
