
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
  Headphones,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact Us | Addior Mechanics",
  description:
    "Contact Addior Mechanics for car service bookings, customer support, refunds, warranty claims and service centre partnerships.",
  robots: {
    index: true,
    follow: true,
  },
};

const CONTACT = {
  phone: "+91 9999999999",
  email: "support@example.com",
  whatsapp: "919999999999",
  grievanceEmail: "grievance@example.com",
  grievanceOfficer: "[Officer Name]",
  address: "[Registered Office Address], New Delhi, India",
  workingHours: "Monday – Saturday, 9:00 AM – 7:00 PM",
};

const contactOptions = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak directly with our support team.",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    action: "Call Now",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us your queries or concerns.",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    action: "Send Email",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support",
    description: "Connect with our team on WhatsApp.",
    value: "Chat with our team",
    href: `https://wa.me/${CONTACT.whatsapp}`,
    action: "Start Chat",
    external: true,
  },
];

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-slate-950 px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <Headphones size={16} />
            Customer Support
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            How Can We Help You?
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            Have questions about your car service, booking,
            payment or warranty? Our team is here to help
            you every step of the way.
          </p>

          <div className="mt-6 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Contact Us</span>
          </div>

        </div>
      </section>

      {/* Contact Options */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-3">

          {contactOptions.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={24} />
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  {item.description}
                </p>

                <p className="mt-4 break-words font-semibold text-slate-800">
                  {item.value}
                </p>

                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={
                    item.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  {item.action}
                  <ArrowRight size={16} />
                </a>
              </article>
            );
          })}

        </div>
      </section>

      {/* Contact Form and Company Details */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid items-start gap-8 lg:grid-cols-5">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9 lg:col-span-3">

            <h2 className="text-2xl font-bold text-slate-900">
              Send Us a Message
            </h2>

            <p className="mb-7 mt-2 text-sm text-slate-500">
              Fill in the details below and our support team
              will get back to you.
            </p>

            <ContactForm />

          </div>

          <aside className="space-y-6 lg:col-span-2">

            {/* Office Address */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

              <div className="flex items-start gap-4">
                <MapPin className="shrink-0 text-blue-600" />

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Registered Office
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {CONTACT.address}
                  </p>
                </div>
              </div>

              <hr className="my-6 border-slate-200" />

              <div className="flex items-start gap-4">
                <Clock className="shrink-0 text-blue-600" />

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Support Hours
                  </h2>

                  <p className="mt-2 text-sm text-slate-600">
                    {CONTACT.workingHours}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Timings may vary on public holidays.
                  </p>
                </div>
              </div>

            </div>

            {/* Grievance Redressal */}
            <div
              id="grievance-redressal"
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-3">
                <ShieldCheck className="text-blue-600" />

                <h2 className="text-lg font-bold text-slate-900">
                  Grievance Redressal
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">
                If your concern remains unresolved through our
                customer support channels, you may escalate
                your complaint to our designated grievance
                officer.
              </p>

              <div className="mt-5 space-y-3 text-sm">

                <p className="text-slate-600">
                  <strong className="text-slate-900">
                    Grievance Officer:
                  </strong>{" "}
                  {CONTACT.grievanceOfficer}
                </p>

                <p className="break-words text-slate-600">
                  <strong className="text-slate-900">
                    Email:
                  </strong>{" "}
                  <a
                    href={`mailto:${CONTACT.grievanceEmail}`}
                    className="text-blue-600 hover:underline"
                  >
                    {CONTACT.grievanceEmail}
                  </a>
                </p>

                <p className="text-slate-600">
                  Please include your booking ID, contact
                  details and a description of your concern
                  when submitting a grievance.
                </p>

              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="bg-slate-900 px-6 py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">

          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Own a Car Service Centre?
            </h2>

            <p className="mt-3 max-w-xl text-slate-300">
              Partner with Addior Mechanics and connect with
              customers looking for reliable automotive
              services.
            </p>
          </div>

          <a
            href={`mailto:${CONTACT.email}?subject=Service%20Centre%20Partnership`}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
          >
            Become a Partner
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

    </main>
  );
}
