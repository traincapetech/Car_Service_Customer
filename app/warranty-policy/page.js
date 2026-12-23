
import Link from "next/link";

export const metadata = {
  title: "Service Warranty Policy | Addior Mechanics",
  description:
    "Learn about Addior Mechanics' six-month service warranty, workmanship coverage, genuine OEM and OES spare parts, warranty claims, inspections and customer protection.",
  alternates: {
    canonical: "https://www.addiormechanics.com/warranty-policy",
  },
};



const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      `At Addior Mechanics ("Addior Mechanics", "we", "us", or "our"), we are committed to providing reliable automotive maintenance, professional workmanship and quality replacement components.`,
      `This Service Warranty Policy explains our service warranty commitments, applicable coverage, warranty claim procedures, inspections, rectification, replacement and customer responsibilities.`,
      `This policy applies to eligible automotive services performed by Addior Mechanics or its authorised service personnel.`,
      `This policy should be read together with our Terms of Service and Cancellation & Refund Policy. Nothing in this policy limits mandatory consumer rights available under applicable Indian law.`,
    ],
  },
  {
    id: "warranty-period",
    title: "Six-Month Service Warranty",
    paragraphs: [
      `Addior Mechanics offers a six-month service warranty in accordance with its advertised service commitments.`,
      `The warranty applies to eligible services and workmanship in accordance with the service scope and warranty conditions communicated to the customer.`,
      `The applicable warranty commencement date, covered services and relevant conditions will be identified in the service invoice, warranty documentation or booking confirmation.`,
      `Any service-specific warranty conditions must be clearly communicated to the customer and must not retrospectively restrict an existing warranty entitlement.`,
      `The service warranty does not constitute a comprehensive warranty covering every mechanical, electrical or structural component of the vehicle.`,
    ],
  },
  {
    id: "workmanship",
    title: "Workmanship Warranty",
    paragraphs: [
      `Our workmanship warranty relates to the quality of eligible automotive maintenance, installation and repair work performed by Addior Mechanics.`,
      `Where an issue is attributable to defective workmanship within the applicable warranty coverage, Addior Mechanics will assess the issue and provide an appropriate remedy.`,
    ],
    bullets: [
      "Incorrect installation of an authorised replacement component.",
      "Defective workmanship directly associated with a covered repair.",
      "Improper assembly of components handled during an eligible service.",
      "Service-related issues attributable to the work performed.",
      "Other workmanship defects covered under the applicable service warranty.",
    ],
    closing: [
      `Warranty eligibility will be assessed based on the nature of the reported issue, original service scope, technical findings and applicable consumer protection requirements.`,
    ],
  },
  {
    id: "service-coverage",
    title: "Eligible Automotive Services",
    paragraphs: [
      `Warranty coverage depends on the type of service performed and the specific work authorised by the customer.`,
      `Depending on the confirmed service scope, eligible workmanship may relate to the following automotive service categories:`,
    ],
    groups: [
      {
        title: "Periodic Maintenance",
        items: [
          "Scheduled vehicle servicing.",
          "Engine oil and filter replacement workmanship.",
          "Preventive maintenance activities.",
          "Inspection and maintenance of serviced components.",
        ],
      },
      {
        title: "Mechanical Repairs",
        items: [
          "Engine-related repairs.",
          "Brake system repairs.",
          "Suspension and steering repairs.",
          "Cooling system repairs.",
          "Other authorised mechanical repair work.",
        ],
      },
      {
        title: "Electrical and Diagnostic Services",
        items: [
          "Authorised electrical repairs.",
          "Installation of eligible electrical components.",
          "Battery-related installation workmanship.",
          "Air conditioning and climate control repairs.",
        ],
      },
    ],
    closing: [
      `The inclusion of a service category in this section does not automatically establish coverage for every component or repair within that category. The confirmed service scope and applicable warranty documentation determine the specific coverage.`,
    ],
  },
  {
    id: "genuine-parts",
    title: "Genuine OEM and OES Spare Parts",
    paragraphs: [
      `Addior Mechanics uses genuine OEM or OES spare parts in accordance with its published service commitments and the authorised service scope.`,
      `Replacement components are selected based on vehicle compatibility, technical requirements, availability and applicable quality standards.`,
    ],
    groups: [
      {
        title: "OEM — Original Equipment Manufacturer",
        items: [
          "Components supplied by or under the branding of the original vehicle manufacturer, as applicable.",
          "Selected according to the relevant vehicle specifications.",
          "Subject to applicable manufacturer or supplier warranty conditions.",
        ],
      },
      {
        title: "OES — Original Equipment Supplier",
        items: [
          "Components supplied by manufacturers associated with original equipment supply.",
          "Selected according to applicable compatibility and technical requirements.",
          "Subject to the relevant component manufacturer's or supplier's warranty conditions.",
        ],
      },
    ],
    closing: [
      `Any proposed alternative component will be disclosed to the customer and will require authorisation before installation.`,
      `The applicable part details and warranty information will be communicated through the service invoice or supporting documentation.`,
    ],
  },
  {
    id: "parts-warranty",
    title: "Spare Parts and Manufacturer Warranty",
    paragraphs: [
      `Replacement parts supplied during an automotive service may carry separate manufacturer, distributor or supplier warranties.`,
      `The warranty period and coverage applicable to a replacement component may differ from the Addior Mechanics workmanship warranty.`,
      `Manufacturer warranty claims may require technical inspection, verification of purchase records and assessment under the applicable component warranty conditions.`,
    ],
    bullets: [
      "Manufacturing defects in eligible replacement components.",
      "Component failures covered by the applicable manufacturer warranty.",
      "Incorrect components supplied as part of an authorised service.",
      "Installation-related defects covered under the workmanship warranty.",
    ],
    closing: [
      `Addior Mechanics will provide reasonable assistance with applicable warranty claims relating to components supplied through its services.`,
      `Manufacturer or supplier warranty conditions do not remove Addior Mechanics' own obligations or the customer's statutory consumer rights.`,
    ],
  },
  {
    id: "consumables",
    title: "Consumables and Normal Wear Components",
    paragraphs: [
      `Automotive consumables and certain components naturally deteriorate through normal vehicle operation, environmental exposure and regular usage.`,
      `Ordinary consumption or expected wear does not, by itself, constitute a manufacturing or workmanship defect.`,
    ],
    bullets: [
      "Engine oil and other operating fluids.",
      "Lubricants and cleaning materials.",
      "Oil, air and cabin filters.",
      "Brake pads and other friction materials.",
      "Tyres and other normal wear components.",
      "Wiper blades and similar consumable items.",
    ],
    closing: [
      `Defective products, premature failures attributable to defective workmanship, incorrect installation or other covered defects will remain subject to applicable warranty and consumer remedies.`,
    ],
  },
  {
    id: "warranty-exclusions",
    title: "Warranty Exclusions",
    paragraphs: [
      `The service warranty is intended to address eligible defects associated with covered services, workmanship or components.`,
      `Issues unrelated to the covered service may fall outside the applicable warranty.`,
    ],
    bullets: [
      "Normal wear and tear unrelated to defective workmanship or defective components.",
      "Pre-existing defects unrelated to the service performed.",
      "Damage caused by accidents, collisions or external physical impact.",
      "Damage caused by vehicle misuse, abuse or improper operation.",
      "Damage attributable to flooding, fire or other external events.",
      "Failures caused by incompatible or unauthorised vehicle modifications.",
      "Damage caused by incorrect fuel, contaminated fluids or unsuitable materials.",
      "Unrelated mechanical or electrical failures.",
      "Damage attributable to subsequent improper repairs or third-party interference.",
      "Damage caused by failure to follow documented maintenance or safety instructions.",
    ],
    closing: [
      `An exclusion will be applied only where it is relevant to the reported defect and supported by the circumstances of the claim.`,
      `An unrelated modification, third-party service or missed maintenance activity will not automatically invalidate an otherwise valid warranty claim.`,
      `These exclusions do not override mandatory consumer protection rights or liability arising from deficient services.`,
    ],
  },
  {
    id: "pre-existing-conditions",
    title: "Pre-Existing Vehicle Conditions",
    paragraphs: [
      `Vehicles may have existing mechanical, electrical or structural defects before being submitted for maintenance or repair.`,
      `Where reasonably identifiable, relevant pre-existing conditions may be documented during the initial vehicle inspection.`,
      `Customers will be informed of identified additional repair requirements and associated charges before additional chargeable work is undertaken.`,
      `A pre-existing condition that is unrelated to the authorised service does not ordinarily fall within the workmanship warranty for that service.`,
      `This does not exclude responsibility for damage caused or worsened by defective workmanship during the service.`,
    ],
  },
  {
    id: "declined-repairs",
    title: "Declined Repairs and Safety Recommendations",
    paragraphs: [
      `During servicing, Addior Mechanics may identify additional mechanical issues or safety concerns requiring further attention.`,
      `Customers may approve or decline recommended additional repairs.`,
      `Where a customer declines a recommended repair, the relevant condition and safety recommendation may be documented in the service report.`,
      `Damage directly attributable to an unresolved condition or failure to follow a documented safety recommendation may affect warranty eligibility for that particular issue.`,
      `Declining an unrelated repair does not automatically invalidate warranty coverage for work that has already been authorised and completed.`,
      `Customers should not operate a vehicle that has been identified as unsafe to drive.`,
    ],
  },
  {
    id: "customer-responsibilities",
    title: "Customer Responsibilities",
    paragraphs: [
      `Customers are encouraged to follow reasonable vehicle maintenance and safety practices to support reliable vehicle operation and effective warranty assessment.`,
    ],
    bullets: [
      "Retain the original service invoice and booking reference.",
      "Provide accurate vehicle information and relevant maintenance history.",
      "Follow applicable vehicle manufacturer maintenance recommendations.",
      "Report suspected service-related defects promptly.",
      "Follow documented safety instructions issued during servicing.",
      "Avoid continued vehicle operation where a serious safety issue is suspected.",
      "Provide reasonable access to the vehicle for warranty inspection.",
      "Disclose subsequent repairs or modifications relevant to the reported defect.",
    ],
    closing: [
      `Customer responsibilities will be assessed reasonably and will not be used to deny a valid warranty claim without a relevant basis.`,
    ],
  },
  {
    id: "claim-eligibility",
    title: "Warranty Claim Eligibility",
    paragraphs: [
      `Customers may submit a warranty claim where they reasonably believe that a defect or failure is associated with an eligible service or replacement component.`,
      `Warranty claims will be assessed using the relevant service records, applicable warranty period, technical findings and circumstances of the reported issue.`,
    ],
    bullets: [
      "The reported issue relates to an eligible service or component.",
      "The claim falls within the applicable warranty coverage.",
      "The original service or component purchase can be reasonably verified.",
      "The reported defect is assessed against the applicable warranty conditions.",
      "Any relevant exclusion is supported by the technical findings.",
    ],
    closing: [
      `Customers may also have statutory remedies outside the contractual warranty period where provided by applicable law.`,
    ],
  },
  {
    id: "claim-process",
    title: "How to Submit a Warranty Claim",
    paragraphs: [
      `Customers may submit warranty claims through available customer account features or by contacting Addior Mechanics customer support.`,
      `To assist with verification and technical assessment, customers should provide the following information where available:`,
    ],
    bullets: [
      "Customer name and registered contact information.",
      "Original booking ID or service reference number.",
      "Vehicle registration number.",
      "Vehicle make, model and variant.",
      "Original service invoice or payment confirmation.",
      "Date of the original service.",
      "Description of the reported defect or issue.",
      "Relevant photographs, videos or warning indicators.",
      "Details of subsequent repairs relevant to the reported issue.",
    ],
    closing: [
      `Addior Mechanics may request additional information reasonably necessary to assess the warranty claim.`,
      `Customers should not be required to provide unnecessary personal or financial information unrelated to the claim.`,
    ],
  },
  {
    id: "inspection",
    title: "Warranty Inspection and Technical Assessment",
    paragraphs: [
      `A physical vehicle inspection, computerized diagnostic assessment or component examination may be necessary to determine the cause of a reported issue.`,
      `Addior Mechanics will assess whether the issue is associated with the original service, replacement component, defective workmanship or an unrelated vehicle condition.`,
    ],
    bullets: [
      "Review of the original service invoice and repair authorisations.",
      "Review of inspection photographs and service documentation.",
      "Examination of the affected vehicle system or component.",
      "Diagnostic testing where reasonably necessary.",
      "Assessment of the cause and extent of the reported defect.",
      "Manufacturer or supplier assessment where applicable.",
    ],
    closing: [
      `Any proposed inspection charge for an issue outside warranty coverage must be communicated and agreed before separately chargeable work is undertaken.`,
      `Customers will not be charged for rectification or assessment costs that Addior Mechanics is responsible for under an applicable warranty or mandatory consumer remedy.`,
      `The relevant assessment findings and proposed resolution will be communicated to the customer.`,
    ],
  },
  {
    id: "rectification",
    title: "Warranty Rectification and Re-Performance",
    paragraphs: [
      `Where a warranty claim is accepted, Addior Mechanics will provide an appropriate remedy based on the nature of the covered defect and applicable obligations.`,
      `Where defective workmanship is identified, the affected work may be corrected or performed again without additional charges for the covered rectification.`,
    ],
    bullets: [
      "Correction of defective installation.",
      "Re-performance of eligible repair work.",
      "Adjustment or reassembly of affected components.",
      "Replacement of eligible defective components.",
      "Relevant quality assurance and safety checks.",
      "Other appropriate remedies required under applicable law.",
    ],
    closing: [
      `Additional repairs unrelated to the accepted warranty claim will require a separate quotation and customer authorisation before chargeable work is undertaken.`,
    ],
  },
  {
    id: "replacement",
    title: "Replacement of Defective Components",
    paragraphs: [
      `Where a supplied component is found to be defective and replacement is an appropriate warranty remedy, Addior Mechanics will coordinate the applicable replacement process.`,
      `Replacement components will be selected in accordance with the relevant vehicle compatibility requirements, original service commitments and applicable warranty conditions.`,
      `Where a manufacturer or supplier assessment is required, Addior Mechanics will provide reasonable assistance with the claim process.`,
      `If an appropriate replacement cannot be arranged, alternative remedies will be considered in accordance with applicable warranty obligations and consumer protection requirements.`,
      `Any proposed alternative component will be disclosed to the customer before installation.`,
    ],
  },
  {
    id: "replacement-warranty",
    title: "Warranty After Rectification or Replacement",
    paragraphs: [
      `The warranty applicable to rectified work or replacement components will be determined in accordance with the original service commitments, applicable manufacturer warranty conditions and legal requirements.`,
      `Customers will be informed of any applicable warranty period or conditions relating to replacement components or rectified work.`,
      `Warranty rectification will not be used to retrospectively reduce existing customer entitlements.`,
      `Nothing in this section limits any renewed or extended warranty entitlement required under applicable law or expressly provided by Addior Mechanics.`,
    ],
  },
  {
    id: "claim-outcomes",
    title: "Warranty Claim Outcomes",
    paragraphs: [
      `Following assessment, a warranty claim may result in one or more of the following outcomes:`,
    ],
    groups: [
      {
        title: "Approved Claim",
        items: [
          "Rectification of covered workmanship defects.",
          "Replacement of eligible defective components.",
          "Re-performance of covered services.",
          "Other appropriate warranty remedies.",
        ],
      },
      {
        title: "Further Assessment Required",
        items: [
          "Additional vehicle inspection or diagnostic testing.",
          "Review of supporting service documentation.",
          "Manufacturer or supplier technical assessment.",
          "Request for relevant additional information.",
        ],
      },
      {
        title: "Partially Approved or Declined Claim",
        items: [
          "Explanation of the applicable coverage and technical findings.",
          "Identification of any relevant warranty exclusion.",
          "Separate quotation for unrelated repairs, where appropriate.",
          "Information about available grievance or dispute resolution options.",
        ],
      },
    ],
    closing: [
      `Warranty claims will not be declined arbitrarily. Where a claim is declined or partially approved, the customer will receive an appropriate explanation.`,
    ],
  },
  {
    id: "pickup-delivery",
    title: "Vehicle Pickup and Delivery for Warranty Claims",
    paragraphs: [
      `Vehicle pickup and delivery arrangements for warranty inspections or rectification may be available depending on the service location, vehicle condition and operational availability.`,
      `Customers should contact Addior Mechanics to discuss the appropriate transportation arrangements before submitting a vehicle for warranty assessment.`,
      `Any applicable transportation conditions or charges will be communicated before the customer agrees to the arrangement.`,
      `Where transportation costs are the responsibility of Addior Mechanics under an applicable warranty or legal obligation, those costs will not be improperly transferred to the customer.`,
      `Vehicles identified as unsafe to drive should be transported using appropriate recovery arrangements.`,
    ],
  },
  {
    id: "third-party-repairs",
    title: "Third-Party Repairs and Vehicle Modifications",
    paragraphs: [
      `Customers are free to obtain automotive services from other service providers.`,
      `Where subsequent third-party repairs, modifications or component replacements are relevant to a reported warranty issue, those activities may be considered during technical assessment.`,
      `Warranty coverage may be affected where the reported defect is directly attributable to improper third-party repairs, incompatible modifications or damage caused by external intervention.`,
      `Unrelated third-party maintenance or repair work will not automatically invalidate the entire Addior Mechanics service warranty.`,
    ],
  },
  {
    id: "customer-supplied-parts",
    title: "Customer-Supplied Spare Parts",
    paragraphs: [
      `Where Addior Mechanics agrees to install components supplied directly by the customer, the applicable installation and warranty conditions will be communicated before the work is authorised.`,
      `Manufacturer or product warranties for customer-supplied components may need to be pursued through the original seller or manufacturer.`,
      `Addior Mechanics remains responsible for applicable workmanship obligations relating to installation work performed by its personnel.`,
      `Any limitation relating to customer-supplied components must not exclude responsibility for defective installation or other legally applicable obligations.`,
    ],
  },
  {
    id: "processing",
    title: "Warranty Claim Processing",
    paragraphs: [
      `Warranty claim processing may involve vehicle inspection, diagnostic testing, verification of service records, spare parts availability and manufacturer or supplier assessment.`,
      `The expected resolution process will be communicated to the customer based on the nature of the claim.`,
      `Addior Mechanics will take reasonable steps to resolve eligible warranty claims without unreasonable delay and in accordance with applicable legal requirements.`,
      `Customers will be informed of material developments affecting the assessment or completion of their warranty claim.`,
    ],
  },
  {
    id: "refunds",
    title: "Warranty-Related Refunds",
    paragraphs: [
      `Where a refund is an appropriate remedy for a covered defect, deficient service or unresolved warranty issue, the refund will be assessed in accordance with applicable law and our Cancellation & Refund Policy.`,
      `The appropriate remedy may include rectification, replacement, re-performance, a full or partial refund, or another remedy available under applicable law.`,
      `Customers will not be required to accept repeated unsuccessful repairs where another remedy is legally available and appropriate.`,
      `Warranty-related refunds will be processed in accordance with the applicable refund procedure.`,
    ],
  },
  {
    id: "service-records",
    title: "Warranty Documentation and Service Records",
    paragraphs: [
      `Addior Mechanics may maintain service invoices, inspection reports, repair authorisations, replacement component details and warranty claim records to support service quality and customer assistance.`,
      `Customers are encouraged to retain their service documentation for future reference.`,
      `Where digital service records are available, customers may access relevant information through the customer portal or authorised support channels.`,
      `Personal information and vehicle-related records will be handled in accordance with our Privacy Policy and applicable data protection requirements.`,
    ],
  },
  {
    id: "consumer-rights",
    title: "Consumer Rights and Applicable Law",
    paragraphs: [
      `This Service Warranty Policy is governed by the applicable laws of India.`,
      `Nothing in this policy excludes or restricts mandatory rights available under the Consumer Protection Act, 2019, applicable Consumer Protection (E-Commerce) Rules, 2020, or other relevant legislation.`,
      `Customers may seek appropriate remedies for defective goods, deficient services, unfair trade practices or other violations of applicable consumer protection requirements.`,
      `Where a warranty condition conflicts with a mandatory legal requirement, the applicable legal requirement shall prevail.`,
      `The contractual service warranty is additional to, and does not replace, applicable statutory consumer rights.`,
    ],
  },
  {
    id: "policy-updates",
    title: "Changes to This Warranty Policy",
    paragraphs: [
      `Addior Mechanics may update this Service Warranty Policy to reflect changes in its services, component procurement arrangements, operational procedures or legal obligations.`,
      `Updated versions will be published on this page with a revised effective date.`,
      `Changes will not retrospectively remove or reduce warranty rights associated with previously completed services without a lawful basis.`,
      `Customers are encouraged to review the applicable warranty conditions when booking automotive services.`,
    ],
  },
];

const highlights = [
  {
    number: "01",
    title: "6-Month Service Warranty",
    description:
      "Warranty protection in accordance with our advertised service commitments.",
  },
  {
    number: "02",
    title: "Genuine OEM & OES Parts",
    description:
      "Quality replacement components selected for vehicle compatibility.",
  },
  {
    number: "03",
    title: "Workmanship Protection",
    description:
      "Assessment and rectification of eligible service-related defects.",
  },
  {
    number: "04",
    title: "Warranty Assistance",
    description:
      "Transparent claim assessment and customer support.",
  },
];

const claimSteps = [
  {
    title: "Submit Your Claim",
    description:
      "Contact our support team with your booking reference and reported issue.",
  },
  {
    title: "Service Verification",
    description:
      "We review the original service records and applicable warranty coverage.",
  },
  {
    title: "Technical Inspection",
    description:
      "The affected vehicle system or component is assessed where necessary.",
  },
  {
    title: "Warranty Resolution",
    description:
      "An appropriate remedy is communicated based on the assessment.",
  },
];

export default function WarrantyPolicyPage() {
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
              Service Warranty Policy
            </span>
          </nav>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">

            <span className="h-2 w-2 rounded-full bg-red-500" />

            <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Quality Assurance & Customer Protection
            </span>

          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Service{" "}
            <span className="text-red-500">
              Warranty Policy
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-400 md:text-lg">
            Drive with confidence. Learn about our
            six-month service warranty, workmanship
            protection, genuine replacement components
            and warranty claim procedures.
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

      {/* Warranty Highlights */}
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

      {/* Six-Month Warranty Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-12">

        <div className="overflow-hidden rounded-2xl bg-slate-950 p-8 text-white md:p-10">

          <div className="grid items-center gap-8 md:grid-cols-[200px_minmax(0,1fr)]">

            <div className="text-center md:border-r md:border-white/10 md:pr-8">

              <span className="block text-7xl font-black tracking-tight text-red-500">
                6
              </span>

              <span className="mt-2 block text-sm font-bold uppercase tracking-widest text-white">
                Months
              </span>

              <span className="mt-2 block text-xs text-slate-400">
                Service Warranty
              </span>

            </div>

            <div>
              <h2 className="text-2xl font-bold md:text-3xl">
                Confidence in Every Service
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
                Our six-month service warranty reflects
                our commitment to professional workmanship
                and customer satisfaction. Eligible services
                are covered in accordance with the
                applicable warranty terms and service
                documentation.
              </p>

              <a
                href="#claim-process"
                className="mt-6 inline-flex rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                How to Claim Warranty
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Warranty Claim Process */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-12">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

          <h2 className="text-2xl font-bold tracking-tight">
            Warranty Claim Process
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            A straightforward process for reporting and
            resolving eligible warranty issues.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {claimSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-xl border border-slate-100 bg-slate-50 p-5"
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
              aria-label="Warranty policy contents"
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
                href="#contact"
                className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-red-50 hover:text-red-600"
              >
                <span className="text-xs font-semibold text-slate-400">
                  {sections.length + 1}
                </span>

                Contact & Grievances
              </a>

            </nav>

            <div className="mt-6 border-t border-slate-200 pt-5">

              <p className="text-xs leading-5 text-slate-500">
                Need help with a warranty claim?
              </p>

              <a
                href="#contact"
                className="mt-3 block rounded-lg bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Contact Support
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
                href="#contact"
                className="block text-sm text-slate-600"
              >
                {sections.length + 1}. Contact & Grievances
              </a>

            </nav>
          </details>

          {/* Warranty Document */}
          <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Introduction */}
            <div className="border-b border-slate-200 bg-slate-50 p-6 md:p-8">

              <h2 className="text-xl font-bold">
                Our Commitment to Quality
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                At Addior Mechanics, we believe that
                professional automotive servicing should
                be supported by transparent warranty
                commitments. This policy explains the
                protection available for eligible services,
                workmanship and replacement components.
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
                        className="text-sm leading-7 text-slate-600 md:text-base md:leading-8"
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
                    Warranty Support & Grievance Redressal
                  </h2>

                </div>

                <p className="mb-6 leading-7 text-slate-600">
                  For warranty claims, service-related
                  complaints, replacement component
                  assistance or questions regarding this
                  policy, please contact our customer
                  support team.
                </p>

                <div className="rounded-2xl bg-slate-950 p-6 text-white md:p-8">

                  <h3 className="text-xl font-bold">
                    Addior Mechanics
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Warranty, Quality Assurance & Customer Support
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
                        Support Hours
                      </p>

                      <p className="mt-1">
                        Monday – Sunday
                      </p>

                      <p>7:00 AM – 9:00 PM</p>
                    </div>

                    <div>
                      <p className="text-slate-400">
                        Warranty Support Email
                      </p>

                      <p className="mt-1">
                        [Official support email]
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

                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">

                    <a
                      href="tel:18002098800"
                      className="inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      Contact Warranty Support
                    </a>

                  </div>
                </div>

                <p className="mt-6 text-sm leading-7 text-slate-600">
                  If your warranty-related grievance remains
                  unresolved, you may pursue appropriate
                  remedies before the competent consumer
                  commission, court or other authorised
                  body in accordance with applicable law.
                </p>

              </section>
            </div>

            {/* Related Policies */}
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
