// components/sections/ContactSection.tsx
"use client";

import { useState, type FormEvent } from "react";
import { MailIcon, MapPinIcon, LinkedinIcon, GithubIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { MotionSection } from "@/components/ui/MotionSection";
import { ContactCard } from "@/components/ui/contact-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  };

  return (
    <section id="contact" className="section-pad mx-auto max-w-6xl px-6">
      <MotionSection>
        <ContactCard
          title="Get in touch"
          description="Have a project in mind, need web maintenance, design, or AI workflow support? Send a message and I'll reply within one business day."
          contactInfo={[
            {
              icon: MailIcon,
              label: "Email",
              value: profile.contact.email,
              href: `mailto:${profile.contact.email}`,
            },
            {
              icon: MapPinIcon,
              label: "Location",
              value: profile.location,
            },
            {
              icon: LinkedinIcon,
              label: "LinkedIn",
              value: "linkedin.com/in/farhan28",
              href: profile.contact.linkedin,
            },
            {
              icon: GithubIcon,
              label: "GitHub",
              value: "github.com/FarhanAlkaff",
              href: profile.contact.github,
            },
          ]}
        >
          {status === "sent" ? (
            <div className="w-full py-8 text-center">
              <p className="text-base font-semibold" style={{ color: "var(--color-text)" }}>
                Message sent.
              </p>
              <p className="mt-1.5 text-sm" style={{ color: "var(--color-muted)" }}>
                Thank you for reaching out. I&apos;ll reply within one business day.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={() => {
                  setForm({ name: "", email: "", subject: "", message: "" });
                  setStatus("idle");
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-subject">Project / Need</Label>
                <Input
                  id="contact-subject"
                  type="text"
                  placeholder="Web Dev, Design, Video, or AI Workflow"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  required
                  placeholder="Briefly describe your project or inquiry..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>
              <Button className="w-full" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send Message"}
              </Button>
            </form>
          )}
        </ContactCard>
      </MotionSection>
    </section>
  );
}
