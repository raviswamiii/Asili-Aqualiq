import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";
import { SocialChannelLink } from "@/components/shared/SocialIcon";
import { hasContactDetails } from "@/lib/contact";

export function ContactInfoSection() {
  const { contactInfo } = companyData.contactPage;
  const { socialLinks } = companyData.brand;

  // Only real details are shown: with none filled in, render no empty section
  if (!hasContactDetails) return null;

  return (
    <section className="border-t border-line/15 bg-paper py-12 sm:py-16 lg:py-28">
      <Container size="wide">
        <SectionTransition>
          <SectionHeading
            heading={contactInfo.heading}
          />

          <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactInfo.email ? (
              <div className="border border-line/20 bg-panel p-7 space-y-3">
                <div className="flex items-center gap-2.5 text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="text-label">{contactInfo.emailLabel}</span>
                </div>
                <p className="pt-1">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="font-editorial text-xl sm:text-2xl text-ink hover:text-gold transition-colors break-all"
                  >
                    {contactInfo.email}
                  </a>
                </p>
              </div>
            ) : null}

            {contactInfo.phone ? (
              <div className="border border-line/20 bg-panel p-7 space-y-3">
                <div className="flex items-center gap-2.5 text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="text-label">{contactInfo.phoneLabel}</span>
                </div>
                <p className="pt-1">
                  <a
                    href={`tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`}
                    className="font-editorial text-xl sm:text-2xl text-ink hover:text-gold transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </p>
              </div>
            ) : null}

            {contactInfo.addressLines.length > 0 ? (
              <div className="border border-line/20 bg-panel p-7 space-y-3">
                <div className="flex items-center gap-2.5 text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="text-label">{contactInfo.addressLabel}</span>
                </div>
                <address className="not-italic pt-1 space-y-1 text-sm leading-relaxed text-muted">
                  {contactInfo.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            ) : null}

            {contactInfo.businessHours.length > 0 ? (
              <div className="border border-line/20 bg-panel p-7 space-y-3">
                <div className="flex items-center gap-2.5 text-accent">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span className="text-label">{contactInfo.hoursLabel}</span>
                </div>
                <dl className="pt-1 space-y-2 text-sm">
                  {contactInfo.businessHours.map((slot) => (
                    <div key={slot.days}>
                      <dt className="text-ink">{slot.days}</dt>
                      <dd className="text-xs text-muted">{slot.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>

          {socialLinks.length > 0 ? (
            <div className="mt-8 border border-line/20 bg-panel/60 p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-label text-accent">
                {contactInfo.socialHeading}
              </span>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <SocialChannelLink
                    key={social.platform}
                    social={social}
                    ariaLabel={`${social.label} (${social.handle})`}
                    title={`${social.label} · ${social.handle}`}
                    className="inline-flex h-10 w-10 items-center justify-center border border-line/25 bg-paper/70 text-gold transition-colors hover:border-accent hover:text-ink"
                  />
                ))}
              </div>
            </div>
          ) : null}
        </SectionTransition>
      </Container>
    </section>
  );
}
