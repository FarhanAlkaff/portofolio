import React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon, PlusIcon } from "lucide-react";

export type ContactInfoProps = React.ComponentProps<"div"> & {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

type ContactCardProps = React.ComponentProps<"div"> & {
  title?: string;
  description?: string;
  contactInfo?: ContactInfoProps[];
  formSectionClassName?: string;
};

export function ContactCard({
  title = "Get in touch",
  description = "Have a project in mind or want to collaborate? Fill out the form and I will respond within one business day.",
  contactInfo,
  className,
  formSectionClassName,
  children,
  ...props
}: ContactCardProps) {
  return (
    <div
      className={cn(
        "relative grid h-full w-full border border-[var(--color-border)] bg-[var(--color-surface)] md:grid-cols-2 lg:grid-cols-3",
        className
      )}
      style={{ boxShadow: "var(--shadow-card)" }}
      {...props}
    >
      {/* Corner plus markers — subtle accent */}
      <PlusIcon
        className="absolute -top-3 -left-3 h-6 w-6"
        style={{ color: "var(--color-muted-2)" }}
        aria-hidden="true"
      />
      <PlusIcon
        className="absolute -top-3 -right-3 h-6 w-6"
        style={{ color: "var(--color-muted-2)" }}
        aria-hidden="true"
      />
      <PlusIcon
        className="absolute -bottom-3 -left-3 h-6 w-6"
        style={{ color: "var(--color-muted-2)" }}
        aria-hidden="true"
      />
      <PlusIcon
        className="absolute -right-3 -bottom-3 h-6 w-6"
        style={{ color: "var(--color-muted-2)" }}
        aria-hidden="true"
      />

      <div className="flex flex-col justify-between lg:col-span-2">
        <div className="relative h-full space-y-5 px-5 py-8 md:p-10">
          <span
            className="font-code text-xs uppercase tracking-widest block"
            style={{ color: "var(--color-accent)" }}
          >
            Contact
          </span>
          <h2
            className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
            style={{ color: "var(--color-text)" }}
          >
            {title}
          </h2>
          <p
            className="max-w-xl text-sm leading-relaxed md:text-base"
            style={{ color: "var(--color-muted)" }}
          >
            {description}
          </p>
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            {contactInfo?.map((info, index) => (
              <ContactInfo key={index} {...info} />
            ))}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "flex h-full w-full items-center border-t border-[var(--color-border)] bg-[var(--color-surface-2)]/60 p-6 md:col-span-1 md:border-t-0 md:border-l",
          formSectionClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

function ContactInfo({
  icon: Icon,
  label,
  value,
  href,
  className,
  ...props
}: ContactInfoProps) {
  const content = (
    <>
      <div
        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)] p-3 flex-shrink-0"
        style={{ color: "var(--color-accent)" }}
      >
        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium" style={{ color: "var(--color-text)" }}>
          {label}
        </p>
        <p
          className="text-xs truncate"
          style={{ color: "var(--color-muted)" }}
        >
          {value}
        </p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className={cn(
          "flex items-center gap-3 py-2 transition-opacity hover:opacity-80",
          className
        )}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={cn("flex items-center gap-3 py-2", className)} {...props}>
      {content}
    </div>
  );
}
