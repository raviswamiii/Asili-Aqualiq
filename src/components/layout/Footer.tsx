import Link from "next/link";
import { companyData } from "@/data/companyData";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Container } from "@/components/shared/Container";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { SectionTransition } from "@/components/shared/SectionTransition";
import { SocialChannelLink } from "@/components/shared/SocialIcon";

export function Footer() {
  const { brand, navigation, contactPage, footer } = companyData;
  const { contactInfo } = contactPage;

  return (
    <footer className="relative border-t border-line/20 bg-panel text-ink">
      <Container size="wide" className="py-12 sm:py-16 lg:py-20">
        <SectionTransition>
          <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-12 lg:gap-10">
            {/* Brand Column */}
            <div className="sm:col-span-2 md:col-span-3 lg:col-span-5 space-y-6">
              <Link href={companyData.routes.home} className="inline-block">
                <BrandLogo showSubmark />
              </Link>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                {footer.brandStatement}
              </p>
              <p className="text-label text-accent">
                {brand.originLabel}
              </p>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-label text-accent">
                {footer.navigationHeading}
              </h2>
              <ul className="space-y-3 text-sm">
                {navigation.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted transition-colors duration-200 hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column: real details only, hidden until there are some */}
            {contactInfo.email || contactInfo.phone || contactInfo.addressLines.length > 0 ? (
              <div className="sm:order-last sm:col-span-2 md:order-none md:col-span-1 lg:col-span-3 space-y-4">
                <h2 className="text-label text-accent">
                  {footer.contactHeading}
                </h2>
                <div className="space-y-2.5 text-sm text-muted">
                  {contactInfo.email ? (
                    <p>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="transition-colors duration-200 hover:text-gold"
                      >
                        {contactInfo.email}
                      </a>
                    </p>
                  ) : null}
                  {contactInfo.phone ? (
                    <p>
                      <a
                        href={`tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`}
                        className="transition-colors duration-200 hover:text-gold"
                      >
                        {contactInfo.phone}
                      </a>
                    </p>
                  ) : null}
                  {contactInfo.addressLines.length > 0 ? (
                    <address className="not-italic pt-1 leading-relaxed text-xs text-muted/85">
                      {contactInfo.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* Social / Channels Column */}
            {brand.socialLinks.length > 0 ? (
              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-label text-accent">
                  {footer.socialHeading}
                </h2>
                <ul className="-ml-1.5 flex flex-wrap items-center gap-1">
                  {brand.socialLinks.map((social) => (
                    <li key={social.platform}>
                      <SocialChannelLink social={social} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="mt-10 sm:mt-12 lg:mt-14 border-t border-line/15 pt-6 sm:pt-7 lg:pt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs text-muted">
                {footer.copyrightPrefix} <CurrentYear /> {footer.copyrightSuffix}
              </p>
              
            </div>

           
          </div>
        </SectionTransition>
      </Container>
    </footer>
  );
}
