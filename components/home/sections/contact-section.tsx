"use client";

import { FormEvent, useState } from "react";
import { SeamlessMarquee } from "@/components/home/contact/seamless-marquee";
import { useContactSectionAnimations } from "@/components/home/contact/section-animations";
import { sectionLayout } from "@/lib/design/section-layout";
import { masks } from "@/lib/svg/masks";

const SUPPORT_EMAIL = "support@dailydecimals.com";
const CARD_EDGE = "#111111";

const EMAIL_MARQUEE_COPIES = 8;

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  message: "",
};

function ContactPatternBackground() {
  return (
    <div
      data-contact-card-bg
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_8%,rgba(255,77,0,0.38),transparent_42%),radial-gradient(circle_at_92%_82%,rgba(255,120,40,0.24),transparent_48%),linear-gradient(155deg,#141414_0%,#0a0a0a_52%,#111111_100%)]" />
      <div className="absolute inset-0 opacity-[0.28] [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute -left-28 top-[12%] h-[300px] w-[300px] rounded-full bg-[#ff4d00]/14 blur-3xl" />
      <div className="absolute -right-20 bottom-[8%] h-[340px] w-[340px] rounded-full bg-[#ff6b2d]/12 blur-3xl" />
    </div>
  );
}

function EmailMarqueeItem() {
  return (
    <span className="font-['Cal_Sans',sans-serif] text-[clamp(28px,3vw,36px)] leading-[1.1] tracking-[-1.2px] whitespace-nowrap text-white">
      {SUPPORT_EMAIL}
    </span>
  );
}

function EmailMarqueeStrip({ active }: { active: boolean }) {
  return (
    <div
      data-contact-email-marquee
      className="relative h-[64px] w-full overflow-hidden"
      style={{
        WebkitMaskImage: masks.fadeHorizontalCompact,
        maskImage: masks.fadeHorizontalCompact,
      }}
    >
      <SeamlessMarquee
        active={active}
        direction="left"
        gap="72px"
        edgeColor={CARD_EDGE}
        className="h-[64px]"
        trackClassName="h-[64px]"
      >
        {Array.from({ length: EMAIL_MARQUEE_COPIES }, (_, index) => (
          <EmailMarqueeItem key={index} />
        ))}
      </SeamlessMarquee>
    </div>
  );
}

export function ContactSection() {
  const { sectionRef, emailMarqueeActive } = useContactSectionAnimations();
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [sentViaWebhook, setSentViaWebhook] = useState(false);

  const openMailDraft = (name: string, email: string, message: string) => {
    const subject = encodeURIComponent(`New enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Please fill all the fields before submitting.");
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setStatus("submitting");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setError(payload.error ?? "Something went wrong. Please try again.");
        return;
      }

      const delivered = Boolean(payload.delivered);
      setSentViaWebhook(delivered);

      if (!delivered) {
        openMailDraft(name, email, message);
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setError("Could not send your message. Please email us directly.");
    }
  };

  const fieldClass =
    "contact-field w-full appearance-none rounded-none border-0 border-b border-white/20 bg-transparent pb-4 pt-2 font-['Inter',sans-serif] text-[clamp(18px,1.6vw,22px)] font-normal tracking-[-0.18px] text-white shadow-none ring-0 placeholder:text-white/45 outline-none transition-colors duration-200 focus:border-white/45 focus:placeholder:text-white/35";

  return (
    <div
      id="contact"
      className="absolute left-[calc(50%+0.5px)] flex w-[1727px] min-w-[1667px] max-w-[1920px] -translate-x-1/2 flex-col items-center px-[64px]"
      style={{ top: sectionLayout.contact }}
      data-name="Container"
    >
      <section
        ref={sectionRef}
        className="flex w-full max-w-[1599px] flex-col items-center"
        data-name="Section - Desktop"
      >
        <div
          data-contact-card
          data-contact-reveal-target
          className="relative w-full overflow-hidden rounded-[32px]"
          data-name="Container"
        >
          <div data-contact-animate className="absolute inset-0" aria-hidden>
            <ContactPatternBackground />
          </div>

          <div
            data-contact-heading
            data-contact-animate
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] flex justify-center overflow-hidden"
            style={{
              WebkitMaskImage: masks.contactHeadingFade,
              maskImage: masks.contactHeadingFade,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
            }}
          >
            <div className="relative w-full px-[clamp(16px,4vw,48px)] pt-[clamp(28px,4vw,48px)]">
              <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent via-[#0c0c0c]/40 to-[#0c0c0c]" />
              <h2
                data-contact-heading-title
                className="relative text-center font-['Inter',sans-serif] text-[clamp(72px,11vw,204px)] font-medium leading-[0.92] tracking-[-0.05em] bg-gradient-to-b from-white/[0.32] via-white/[0.16] to-transparent bg-clip-text text-transparent"
              >
                Let&apos;s Connect
              </h2>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center px-[clamp(32px,6vw,96px)] pb-[64px] pt-[clamp(152px,18vw,220px)]">
            <div className="flex w-full flex-col gap-[56px]">
              <div className="grid w-full grid-cols-1 items-start gap-[48px] lg:grid-cols-[minmax(280px,360px)_1fr] lg:gap-[64px]">
                <div
                  data-contact-copy
                  data-contact-animate
                  className="flex flex-col gap-4 text-white"
                >
                  <h3 className="font-['Cal_Sans',sans-serif] text-[clamp(40px,5vw,64px)] leading-[1.06] tracking-[-2px]">
                    Got project
                    <br />
                    in mind?
                  </h3>
                  <p className="font-['Inter',sans-serif] text-[clamp(18px,1.5vw,20px)] leading-[1.35] tracking-[-0.14px] text-white/80">
                    Let&apos;s make something happen together
                  </p>
                </div>

                <form
                  data-contact-form
                  data-contact-animate
                  className="flex w-full min-w-0 flex-col gap-[clamp(28px,3vw,40px)]"
                  onSubmit={onSubmit}
                >
                  <label className="flex w-full flex-col gap-2.5">
                    <span className="font-['Inter',sans-serif] text-[clamp(17px,1.4vw,20px)] leading-[1.4] tracking-[-0.16px] text-white">
                      Your Name
                    </span>
                    <input
                      value={form.name}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, name: event.target.value }))
                      }
                      className={fieldClass}
                      placeholder="Enter your Name"
                      autoComplete="name"
                      name="name"
                      required
                    />
                  </label>

                  <label className="flex w-full flex-col gap-2.5">
                    <span className="font-['Inter',sans-serif] text-[clamp(17px,1.4vw,20px)] leading-[1.4] tracking-[-0.16px] text-white">
                      Your Email
                    </span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, email: event.target.value }))
                      }
                      className={fieldClass}
                      placeholder="Enter the Email"
                      autoComplete="email"
                      name="email"
                      required
                    />
                  </label>

                  <label className="flex w-full flex-col gap-2.5">
                    <span className="font-['Inter',sans-serif] text-[clamp(17px,1.4vw,20px)] leading-[1.4] tracking-[-0.16px] text-white">
                      Project Description
                    </span>
                    <textarea
                      data-lenis-prevent
                      value={form.message}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, message: event.target.value }))
                      }
                      className={`${fieldClass} min-h-[120px] resize-y leading-[1.45]`}
                      placeholder="Type Here..."
                      name="message"
                      required
                    />
                  </label>

                  <div className="flex w-full flex-col gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="relative flex h-[clamp(52px,5vw,60px)] w-full items-center justify-center overflow-hidden rounded-[50px] bg-[#dcdcdc] font-['Inter',sans-serif] text-[clamp(16px,1.4vw,18px)] font-medium tracking-[-0.14px] text-[#0a0a0a] shadow-[0_12px_12px_-6px_rgba(26,26,26,0.12),0_5px_5px_-2px_rgba(26,26,26,0.06)] transition hover:bg-[#ececec] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-[50px] bg-white/16 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.24),inset_0_4px_16px_rgba(255,255,255,0.16)]"
                      />
                      <span className="relative">
                        {status === "submitting" ? "Sending..." : "Send Now!"}
                      </span>
                    </button>

                    {status === "success" ? (
                      <p
                        className="font-['Inter',sans-serif] text-[15px] text-white/85"
                        role="status"
                      >
                        {sentViaWebhook
                          ? "Thanks! Your message was received — we'll get back to you within 24 hours."
                          : "Thanks! Your email draft is open — hit send and we'll reply within 24 hours."}
                      </p>
                    ) : null}
                    {status === "error" && error ? (
                      <p
                        className="font-['Inter',sans-serif] text-[15px] text-[#ffb4a8]"
                        role="alert"
                      >
                        {error}
                      </p>
                    ) : null}
                  </div>
                </form>
              </div>

              <div data-contact-animate className="w-full">
                <EmailMarqueeStrip active={emailMarqueeActive} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
