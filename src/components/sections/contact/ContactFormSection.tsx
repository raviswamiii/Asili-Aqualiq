"use client";

import { type FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, Mail } from "lucide-react";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactFormSection() {
  const { form, contactInfo } = companyData.contactPage;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [statusMessage, setStatusMessage] = useState("");
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = "Please provide a brief inquiry subject.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please include at least 10 characters in your message.";
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const fullSubject = `${form.mailtoSubjectPrefix} ${subject.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:${contactInfo.email}?subject=${encodeURIComponent(
      fullSubject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreparedMailto(null);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      setStatusMessage("Please correct the highlighted fields below.");
      return;
    }

    if (form.submissionMode === "endpoint" && form.endpointUrl) {
      setStatus("submitting");
      try {
        const response = await fetch(form.endpointUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        setStatus("success");
        setStatusMessage(form.endpointSuccessMessage);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } catch {
        setStatus("error");
        setStatusMessage(form.errorMessage);
      }
      return;
    }

    if (form.submissionMode === "mailto") {
      const href = buildMailtoHref();
      setPreparedMailto(href);
      window.location.href = href;
      setStatus("success");
      setStatusMessage(form.mailtoSuccessMessage);
      return;
    }

    // Honest frontend preview mode
    setStatus("success");
    setStatusMessage(form.previewSuccessMessage);
  };

  return (
    <section className="border-t border-line/15 bg-panel py-12 sm:py-16 lg:py-28">
      <Container size="narrow">
        <SectionHeading
          eyebrow={form.eyebrow}
          heading={form.heading}
          description={form.description}
        />

        <p className="mt-4 text-xs text-muted/85 border-l border-line/35 pl-4">
          {form.previewNotice}
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 sm:mt-8 lg:mt-10 border border-line/25 bg-paper p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="block text-eyebrow text-gold mb-2"
              >
                {form.fields.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={form.fields.namePlaceholder}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className="w-full min-h-[46px] border border-line/25 bg-panel px-4 py-3 text-sm text-ink placeholder:text-muted/45 focus:border-gold focus:outline-none"
              />
              {errors.name ? (
                <p id="contact-name-error" className="mt-1.5 text-xs text-gold">
                  {errors.name}
                </p>
              ) : null}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                className="block text-eyebrow text-gold mb-2"
              >
                {form.fields.emailLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={form.fields.emailPlaceholder}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                className="w-full min-h-[46px] border border-line/25 bg-panel px-4 py-3 text-sm text-ink placeholder:text-muted/45 focus:border-gold focus:outline-none"
              />
              {errors.email ? (
                <p id="contact-email-error" className="mt-1.5 text-xs text-gold">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="contact-subject"
              className="block text-eyebrow text-gold mb-2"
            >
              {form.fields.subjectLabel}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={form.fields.subjectPlaceholder}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              className="w-full min-h-[46px] border border-line/25 bg-panel px-4 py-3 text-sm text-ink placeholder:text-muted/45 focus:border-gold focus:outline-none"
            />
            {errors.subject ? (
              <p id="contact-subject-error" className="mt-1.5 text-xs text-gold">
                {errors.subject}
              </p>
            ) : null}
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="block text-eyebrow text-gold mb-2"
            >
              {form.fields.messageLabel}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={form.fields.messagePlaceholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              className="w-full border border-line/25 bg-panel px-4 py-3 text-sm text-ink placeholder:text-muted/45 focus:border-gold focus:outline-none resize-y"
            />
            {errors.message ? (
              <p id="contact-message-error" className="mt-1.5 text-xs text-gold">
                {errors.message}
              </p>
            ) : null}
          </div>

          {status !== "idle" && statusMessage ? (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-3 border p-4 text-sm ${
                status === "success"
                  ? "border-line/50 bg-panel text-gold"
                  : "border-line/40 bg-well text-ink"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
              )}
              <div className="space-y-2">
                <p>{statusMessage}</p>
                {preparedMailto ? (
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-ink underline underline-offset-4 hover:text-gold"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email Client ({contactInfo.email})</span>
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              showArrow
              disabled={status === "submitting"}
            >
              {status === "submitting"
                ? form.fields.submittingLabel
                : form.fields.submitLabel}
            </Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
