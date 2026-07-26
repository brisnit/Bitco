"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileCheck2,
  Paperclip,
  Phone,
  Siren,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { QUOTE_PREFILL_KEY } from "@/components/ai/console";
import { AnchorButton, Button, ButtonLink } from "@/components/ui/button";
import {
  Checkbox,
  ComboInput,
  Field,
  Input,
  Select,
  Textarea,
} from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";
import { SpecTable } from "@/components/ui/spec-table";
import { track } from "@/lib/analytics";
import { applications } from "@/lib/data/applications";
import { productFamilies } from "@/lib/data/families";
import { productById } from "@/lib/data/products";
import { leadProvider } from "@/lib/providers";
import { site } from "@/lib/site";
import type {
  AttachmentRecord,
  ConversationMessage,
  JobProfile,
  LeadRequest,
  LeadResult,
  Recommendation,
} from "@/lib/types";
import { cn, formatInches } from "@/lib/utils";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  preferredContact: "phone" | "email" | "text";
  industry: string;
  application: string;
  productType: string;
  size: string;
  formation: string;
  connection: string;
  quantity: string;
  neededBy: string;
  deliveryLocation: string;
  currentPartNumber: string;
  description: string;
  urgent: boolean;
}

const emptyForm: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  preferredContact: "phone",
  industry: "",
  application: "",
  productType: "",
  size: "",
  formation: "",
  connection: "",
  quantity: "",
  neededBy: "",
  deliveryLocation: "",
  currentPartNumber: "",
  description: "",
  urgent: false,
};

interface AiPrefill {
  profile: JobProfile;
  transcript: ConversationMessage[];
  recommendations: Recommendation[];
  preferredFamily: string;
}

const DRAFT_KEY = "quote-form";

const STEPS = [
  { id: 0, label: "Your details" },
  { id: 1, label: "The job" },
  { id: 2, label: "Logistics" },
  { id: 3, label: "Review" },
] as const;

const CONNECTION_OPTIONS = [
  '2-3/8" API Reg',
  '2-7/8" API Reg',
  '3-1/2" API Reg',
  '4-1/2" API Reg',
  '6-5/8" API Reg',
  '7-5/8" API Reg',
  '2-3/8" IF',
  '3-1/2" IF',
  "DTH hammer shank",
  "Not sure — need help identifying",
];

const FORMATION_OPTIONS = [
  "Clay and silt",
  "Sand and gravel",
  "Cobble and boulders",
  "Sandstone",
  "Shale",
  "Limestone",
  "Granite",
  "Basalt",
  "Quartzite",
  "Chert",
  "Decomposed granite",
  "Mixed / interbedded",
];

export function QuoteForm() {
  const params = useSearchParams();
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState<FormState>(emptyForm);
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [attachments, setAttachments] = React.useState<AttachmentRecord[]>([]);
  const [prefill, setPrefill] = React.useState<AiPrefill | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState<LeadResult | null>(null);
  const errorSummaryRef = React.useRef<HTMLDivElement>(null);
  const bootstrapped = React.useRef(false);

  /* --- bootstrap: AI prefill, product deep link, saved draft ----------
   * Session storage is browser-only, so this genuinely has to run after
   * mount — reading it during render would break SSR and hydration. */
  React.useEffect(() => {
    if (bootstrapped.current) return;
    bootstrapped.current = true;

    const draft = leadProvider.loadDraft<FormState>(DRAFT_KEY);
    let next: FormState = draft ? { ...emptyForm, ...draft } : { ...emptyForm };

    if (params.get("urgent") === "1") next.urgent = true;

    const productId = params.get("product");
    if (productId) {
      const product = productById.get(productId);
      if (product) {
        next = {
          ...next,
          productType: product.name,
          size: next.size || product.diameter.label,
          currentPartNumber: next.currentPartNumber || product.id,
          description:
            next.description ||
            (params.get("doc") === "1"
              ? `Requesting the current specification sheet for ${product.name} (${product.id}).`
              : `Requesting availability for ${product.name} (${product.id}).`),
        };
      }
    }

    const ai = leadProvider.loadDraft<AiPrefill>(QUOTE_PREFILL_KEY);
    if (ai?.profile && params.get("from") === "ai") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only storage read on mount
      setPrefill(ai);
      const p = ai.profile;
      next = {
        ...next,
        application: p.application ?? next.application,
        industry: p.industryLabel ?? next.industry,
        productType: ai.preferredFamily || next.productType,
        size: p.diameterInches
          ? formatInches(p.diameterInches)
          : (p.diameterLabel ?? next.size),
        formation: p.formation ?? next.formation,
        connection: p.connection ?? next.connection,
        quantity: p.quantity ? String(p.quantity) : next.quantity,
        neededBy: next.neededBy,
        deliveryLocation: p.location ?? next.deliveryLocation,
        currentPartNumber: p.partNumber ?? next.currentPartNumber,
        description: next.description || buildDescription(p),
        urgent:
          next.urgent ||
          Boolean(p.timeline && /immediate|rig waiting|asap/i.test(p.timeline)),
      };
      if (p.attachments?.length) setAttachments(p.attachments);
    }

    setForm(next);
    track("quote_started", {
      source: params.get("from") === "ai" ? "ai-conversation" : "direct",
      urgent: next.urgent,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* --- draft persistence --------------------------------------------- */
  React.useEffect(() => {
    if (result) return;
    leadProvider.saveDraft(DRAFT_KEY, form);
  }, [form, result]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validateStep = (index: number): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (index === 0) {
      if (!form.name.trim()) next.name = "We need a name to reply to.";
      if (!form.email.trim() && !form.phone.trim()) {
        next.email = "Give us an email or a phone number.";
        next.phone = "Give us an email or a phone number.";
      }
      if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        next.email = "That email address does not look right.";
      }
      if (form.preferredContact === "phone" && !form.phone.trim()) {
        next.phone = "You asked for a call — we need the number.";
      }
      if (form.preferredContact === "email" && !form.email.trim()) {
        next.email = "You asked for email — we need the address.";
      }
    }

    if (index === 1) {
      if (!form.description.trim() && !form.productType.trim() && !form.size.trim()) {
        next.description =
          "Tell us something about the job — a size, a tool type, or what you are trying to drill.";
      }
    }

    setErrors(next);
    if (Object.keys(next).length) {
      window.setTimeout(() => errorSummaryRef.current?.focus(), 20);
      return false;
    }
    return true;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    track("quote_step_completed", { step: STEPS[step].label });
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFile = (file: File) => {
    const record: AttachmentRecord = {
      id: `att-${attachments.length + 1}-${file.name.length}`,
      name: file.name,
      sizeLabel:
        file.size < 1024 * 1024
          ? `${Math.max(1, Math.round(file.size / 1024))} KB`
          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      kind: file.type.startsWith("image/") ? "photo" : "document",
      receivedAt: new Date().toISOString(),
    };
    setAttachments((a) => [...a, record]);
    track("file_uploaded", { location: "quote-form", kind: record.kind });
  };

  const submit = async () => {
    if (!validateStep(0) || !validateStep(1)) {
      setStep(0);
      return;
    }
    setSubmitting(true);

    const request: LeadRequest = {
      contact: {
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone,
        preferredContact: form.preferredContact,
      },
      industry: form.industry,
      application: form.application,
      productType: form.productType,
      size: form.size,
      formation: form.formation,
      connection: form.connection,
      quantity: form.quantity,
      neededBy: form.neededBy,
      deliveryLocation: form.deliveryLocation,
      currentPartNumber: form.currentPartNumber,
      description: form.description,
      urgent: form.urgent,
      attachments,
      jobProfile: prefill?.profile,
      transcript: prefill?.transcript,
      recommendations: prefill?.recommendations,
      source: prefill ? "ai-conversation" : "quote-form",
    };

    const response = await leadProvider.submit(request);
    setSubmitting(false);
    setResult(response);
    track("quote_submitted", {
      urgent: form.urgent,
      source: request.source,
      attachments: attachments.length,
    });
    leadProvider.clearDraft(DRAFT_KEY);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (result) {
    return <Confirmation result={result} form={form} attachments={attachments} />;
  }

  const errorList = Object.entries(errors).filter(([, v]) => v);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div>
        {/* Step indicator */}
        <ol className="mb-8 flex flex-wrap gap-2" aria-label="Progress">
          {STEPS.map((s) => (
            <li key={s.id} className="flex-1 min-w-32">
              <div
                className={cn(
                  "flex items-center gap-2 border-t-3 pt-3",
                  step === s.id
                    ? "border-orange"
                    : step > s.id
                      ? "border-success"
                      : "border-navy/15",
                )}
                aria-current={step === s.id ? "step" : undefined}
              >
                {step > s.id ? (
                  <Check aria-hidden className="h-4 w-4 text-success" />
                ) : null}
                <span
                  className={cn(
                    "font-display text-[0.8125rem] font-bold",
                    step === s.id
                      ? "text-navy"
                      : step > s.id
                        ? "text-success"
                        : "text-navy/65",
                  )}
                >
                  {s.label}
                </span>
              </div>
            </li>
          ))}
        </ol>

        {errorList.length ? (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            role="alert"
            className="mb-6 rounded-sm border-2 border-error bg-error/[0.06] p-4"
          >
            <h2 className="font-display text-sm font-bold text-error">
              {errorList.length === 1
                ? "One thing to fix"
                : `${errorList.length} things to fix`}
            </h2>
            <ul className="mt-2 flex flex-col gap-1 text-[0.875rem] text-navy/80">
              {errorList.map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {prefill && step === 0 ? (
          <Notice kind="info" className="mb-6" title="Prefilled">
            Loaded from your Bitco AI conversation. Everything is editable, and
            the full transcript will be attached to the request.
          </Notice>
        ) : null}

        {/* Steps */}
        {step === 0 ? (
          <fieldset className="flex flex-col gap-5">
            <legend className="sr-only">Your details</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="q-name" label="Name" required error={errors.name}>
                {(p) => (
                  <Input
                    {...p}
                    value={form.name}
                    autoComplete="name"
                    onChange={(e) => set("name", e.target.value)}
                  />
                )}
              </Field>
              <Field id="q-company" label="Company">
                {(p) => (
                  <Input
                    {...p}
                    value={form.company}
                    autoComplete="organization"
                    onChange={(e) => set("company", e.target.value)}
                  />
                )}
              </Field>
              <Field id="q-email" label="Email" error={errors.email}>
                {(p) => (
                  <Input
                    {...p}
                    type="email"
                    value={form.email}
                    autoComplete="email"
                    inputMode="email"
                    onChange={(e) => set("email", e.target.value)}
                  />
                )}
              </Field>
              <Field id="q-phone" label="Phone" error={errors.phone}>
                {(p) => (
                  <Input
                    {...p}
                    type="tel"
                    value={form.phone}
                    autoComplete="tel"
                    inputMode="tel"
                    onChange={(e) => set("phone", e.target.value)}
                  />
                )}
              </Field>
            </div>

            <Field
              id="q-preferred"
              label="Preferred contact method"
              hint="How you would rather hear back."
              required
            >
              {(p) => (
                <Select
                  {...p}
                  value={form.preferredContact}
                  onChange={(e) =>
                    set(
                      "preferredContact",
                      e.target.value as FormState["preferredContact"],
                    )
                  }
                >
                  <option value="phone">Phone call</option>
                  <option value="text">Text message</option>
                  <option value="email">Email</option>
                </Select>
              )}
            </Field>

            <Checkbox
              id="q-urgent"
              label="This is urgent — the rig is down or waiting"
              description="Urgent requests are routed to a specialist for direct follow-up. If you need someone right now, call 661.834.4348 rather than waiting on a form."
              checked={form.urgent}
              onChange={(e) => {
                set("urgent", e.target.checked);
                if (e.target.checked)
                  track("urgent_request_selected", { location: "quote-form" });
              }}
            />
          </fieldset>
        ) : null}

        {step === 1 ? (
          <fieldset className="flex flex-col gap-5">
            <legend className="sr-only">The job</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="q-industry" label="Industry">
                {(p) => (
                  <Select
                    {...p}
                    value={form.industry}
                    onChange={(e) => set("industry", e.target.value)}
                  >
                    <option value="">Select an industry</option>
                    {applications.map((a) => (
                      <option key={a.slug} value={a.shortName}>
                        {a.shortName}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </Select>
                )}
              </Field>

              <Field
                id="q-application"
                label="Application"
                hint="What the hole is for."
              >
                {(p) => (
                  <Select
                    {...p}
                    value={form.application}
                    onChange={(e) => set("application", e.target.value)}
                  >
                    <option value="">Select an application</option>
                    {applications.map((a) => (
                      <option key={a.slug} value={a.slug}>
                        {a.name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>

              <Field id="q-product" label="Product type">
                {(p) => (
                  <Select
                    {...p}
                    value={form.productType}
                    onChange={(e) => set("productType", e.target.value)}
                  >
                    <option value="">Not sure yet</option>
                    {productFamilies.map((f) => (
                      <option key={f.slug} value={f.name}>
                        {f.name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>

              <Field
                id="q-size"
                label="Size or diameter"
                hint='Finished hole size, e.g. 12-1/4"'
              >
                {(p) => (
                  <Input
                    {...p}
                    value={form.size}
                    inputMode="decimal"
                    placeholder='12-1/4"'
                    onChange={(e) => set("size", e.target.value)}
                  />
                )}
              </Field>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="q-formation"
                  className="font-display text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-navy/80"
                >
                  Formation
                  <span className="ml-1.5 font-sans text-[0.6875rem] font-medium normal-case tracking-normal text-navy/65">
                    optional
                  </span>
                </label>
                <p className="text-[0.8125rem] leading-snug text-navy/65">
                  Type it or pick from the list.
                </p>
                <ComboInput
                  id="q-formation"
                  options={FORMATION_OPTIONS}
                  value={form.formation}
                  placeholder="Hard abrasive granite"
                  onChange={(e) => set("formation", e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="q-connection"
                  className="font-display text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-navy/80"
                >
                  Connection
                  <span className="ml-1.5 font-sans text-[0.6875rem] font-medium normal-case tracking-normal text-navy/65">
                    optional
                  </span>
                </label>
                <p className="text-[0.8125rem] leading-snug text-navy/65">
                  Confirmed rather than assumed, if you have it.
                </p>
                <ComboInput
                  id="q-connection"
                  options={CONNECTION_OPTIONS}
                  value={form.connection}
                  placeholder='4-1/2" API Reg'
                  onChange={(e) => set("connection", e.target.value)}
                />
              </div>

              <Field id="q-quantity" label="Quantity">
                {(p) => (
                  <Input
                    {...p}
                    value={form.quantity}
                    inputMode="numeric"
                    placeholder="2"
                    onChange={(e) => set("quantity", e.target.value)}
                  />
                )}
              </Field>

              <Field
                id="q-part"
                label="Current part number"
                hint="From the tool you are replacing, if there is one."
              >
                {(p) => (
                  <Input
                    {...p}
                    value={form.currentPartNumber}
                    onChange={(e) => set("currentPartNumber", e.target.value)}
                  />
                )}
              </Field>
            </div>

            <Field
              id="q-description"
              label="Describe the job"
              hint="Rig, depth, circulation, what you have already tried — anything that helps."
              required
              error={errors.description}
            >
              {(p) => (
                <Textarea
                  {...p}
                  value={form.description}
                  placeholder='e.g. Drilling a 17-1/2" hole through hard abrasive formation. Current bit is wearing too quickly and coming out under gauge.'
                  onChange={(e) => set("description", e.target.value)}
                />
              )}
            </Field>
          </fieldset>
        ) : null}

        {step === 2 ? (
          <fieldset className="flex flex-col gap-5">
            <legend className="sr-only">Logistics</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="q-needed"
                label="Needed-by date"
                hint="Leave blank if you are planning ahead."
              >
                {(p) => (
                  <Input
                    {...p}
                    type="date"
                    value={form.neededBy}
                    onChange={(e) => set("neededBy", e.target.value)}
                  />
                )}
              </Field>
              <Field
                id="q-location"
                label="Delivery location"
                hint="City and state, or the yard address."
              >
                {(p) => (
                  <Input
                    {...p}
                    value={form.deliveryLocation}
                    autoComplete="address-level2"
                    placeholder="Bakersfield, CA"
                    onChange={(e) => set("deliveryLocation", e.target.value)}
                  />
                )}
              </Field>
            </div>

            {/* Attachments */}
            <div className="rounded-md border-2 border-dashed border-navy/22 bg-white p-6">
              <h3 className="flex items-center gap-2 font-display text-base font-bold">
                <Paperclip aria-hidden className="h-4 w-4 text-orange" />
                Photos or specification sheets
              </h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-navy/72">
                A photo of the tool coming out of the hole is often worth more
                than a paragraph. Face, side profile, gauge and connection, with
                a tape measure in one shot.
              </p>

              <label
                htmlFor="q-file"
                className="mt-4 inline-flex h-12 cursor-pointer items-center gap-2 rounded-sm border-2 border-navy/20 px-4 font-display text-sm font-bold text-navy transition-colors hover:border-orange"
              >
                <Paperclip aria-hidden className="h-4 w-4" />
                Choose a file
              </label>
              <input
                id="q-file"
                type="file"
                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                  e.target.value = "";
                }}
              />

              {attachments.length ? (
                <ul className="mt-4 flex flex-col gap-2">
                  {attachments.map((a) => (
                    <li
                      key={a.id}
                      className="flex items-center gap-3 rounded-sm border border-success/35 bg-success/[0.07] px-3.5 py-3"
                    >
                      <FileCheck2
                        aria-hidden
                        className="h-5 w-5 shrink-0 text-success"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-[0.875rem] font-bold text-navy">
                          {a.name}
                        </span>
                        <span className="block text-[0.75rem] text-navy/65">
                          Document received · {a.sizeLabel} · attached to this
                          request
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setAttachments((list) =>
                            list.filter((x) => x.id !== a.id),
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-sm border border-navy/18 text-navy/70 hover:border-error hover:text-error"
                      >
                        <Trash2 aria-hidden className="h-4 w-4" />
                        <span className="sr-only">Remove {a.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}

              <p className="mt-3 text-[0.75rem] leading-relaxed text-navy/65">
                In this prototype files are recorded but not uploaded anywhere,
                and nothing analyses the image. A specialist reviews attachments
                on a live deployment.
              </p>
            </div>

            <Checkbox
              id="q-urgent-2"
              label="This is urgent — the rig is down or waiting"
              description="Routes the request straight to a specialist for direct follow-up."
              checked={form.urgent}
              onChange={(e) => set("urgent", e.target.checked)}
            />
          </fieldset>
        ) : null}

        {step === 3 ? (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="display-3">Check it over before it goes.</h2>
              <p className="mt-3 leading-relaxed text-navy/75">
                Nothing has been sent yet. Anything wrong here, step back and
                fix it.
              </p>
            </div>

            {form.urgent ? (
              <div className="flex items-start gap-3 rounded-sm border-2 border-orange bg-orange/[0.07] p-4">
                <Siren aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                <div>
                  <p className="font-display text-sm font-bold text-navy">
                    Marked urgent
                  </p>
                  <p className="mt-1 text-[0.875rem] leading-relaxed text-navy/75">
                    If the rig is down right now, call{" "}
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="font-bold underline underline-offset-4"
                      onClick={() =>
                        track("phone_clicked", { location: "quote-review" })
                      }
                    >
                      {site.phone}
                    </a>{" "}
                    instead of waiting on this request.
                  </p>
                </div>
              </div>
            ) : null}

            <ReviewBlock title="Contact">
              <SpecTable
                dense
                rows={[
                  { label: "Name", value: form.name || "—" },
                  { label: "Company", value: form.company || "—" },
                  { label: "Email", value: form.email || "—" },
                  { label: "Phone", value: form.phone || "—" },
                  {
                    label: "Preferred contact",
                    value:
                      form.preferredContact === "phone"
                        ? "Phone call"
                        : form.preferredContact === "text"
                          ? "Text message"
                          : "Email",
                  },
                ]}
              />
            </ReviewBlock>

            <ReviewBlock title="The job">
              <SpecTable
                dense
                rows={[
                  { label: "Industry", value: form.industry || "—" },
                  {
                    label: "Application",
                    value:
                      applications.find((a) => a.slug === form.application)
                        ?.name ??
                      form.application ??
                      "—",
                  },
                  { label: "Product type", value: form.productType || "—" },
                  { label: "Size / diameter", value: form.size || "—" },
                  { label: "Formation", value: form.formation || "—" },
                  { label: "Connection", value: form.connection || "—" },
                  { label: "Quantity", value: form.quantity || "—" },
                  {
                    label: "Current part number",
                    value: form.currentPartNumber || "—",
                  },
                  { label: "Description", value: form.description || "—" },
                ]}
              />
            </ReviewBlock>

            <ReviewBlock title="Logistics">
              <SpecTable
                dense
                rows={[
                  { label: "Needed by", value: form.neededBy || "Not specified" },
                  {
                    label: "Delivery location",
                    value: form.deliveryLocation || "—",
                  },
                  {
                    label: "Attachments",
                    value: attachments.length
                      ? attachments.map((a) => a.name).join(", ")
                      : "None",
                  },
                  {
                    label: "Urgent",
                    value: form.urgent ? "Yes — rig down or waiting" : "No",
                  },
                ]}
              />
            </ReviewBlock>

            {prefill ? (
              <ReviewBlock title="From your Bitco AI conversation">
                <SpecTable
                  dense
                  rows={[
                    {
                      label: "Candidate families",
                      value:
                        prefill.recommendations
                          .map((r) => r.familyName)
                          .join(", ") || "—",
                    },
                    {
                      label: "Transcript",
                      value: `${prefill.transcript.length} messages will be attached`,
                    },
                  ]}
                />
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-navy/65">
                  Recommendations are preliminary and must be confirmed by a
                  Bitco drilling specialist before purchase or field use.
                </p>
              </ReviewBlock>
            ) : null}
          </div>
        ) : null}

        {/* Navigation */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-navy/12 pt-6">
          {step > 0 ? (
            <Button variant="outline" size="lg" onClick={goBack}>
              <ArrowLeft aria-hidden className="h-4 w-4" />
              Back
            </Button>
          ) : null}

          {step < STEPS.length - 1 ? (
            <Button variant="primary" size="lg" onClick={goNext}>
              Continue
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              variant="primary"
              size="xl"
              onClick={submit}
              disabled={submitting}
            >
              {submitting ? "Sending…" : "Send request to Bitco"}
              {!submitting ? <ArrowRight aria-hidden className="h-5 w-5" /> : null}
            </Button>
          )}

          <span className="text-[0.8125rem] text-navy/65">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>
      </div>

      {/* Side rail */}
      <aside className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-md border border-navy/12 bg-white p-6 shadow-plate">
          <h2 className="font-display text-base font-bold">
            Rather talk it through?
          </h2>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-navy/72">
            A form is fine when you know what you need. If you do not, the
            conversation gets there faster.
          </p>
          <div className="mt-4 flex flex-col gap-2.5">
            <AnchorButton
              href={`tel:${site.phoneRaw}`}
              variant="primary"
              size="lg"
              block
              onClick={() => track("phone_clicked", { location: "quote-rail" })}
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone}
            </AnchorButton>
            <ButtonLink href="/find-your-bit" variant="outline" size="lg" block>
              <Sparkles aria-hidden className="h-4 w-4" />
              Ask Bitco AI
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-md border border-navy/12 bg-cream p-6">
          <h2 className="eyebrow mb-3 text-navy/65">What speeds this up</h2>
          <ul className="flex flex-col gap-2 text-[0.875rem] leading-relaxed text-navy/75">
            {[
              "Finished hole diameter",
              "Formation, by interval if it changes",
              "Connection, confirmed not assumed",
              "Circulation — air, mud, foam or reverse",
              "Rig make, or available weight on bit",
              "When you need it and where it ships",
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="mt-2 h-1 w-3 shrink-0 bg-orange" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/resources/information-before-a-quote"
            className="mt-4 inline-flex items-center gap-1.5 font-display text-[0.8125rem] font-bold text-orange-700 underline underline-offset-4"
          >
            The full checklist
            <ArrowRight aria-hidden className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>
    </div>
  );
}

function ReviewBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-md border border-navy/12 bg-white p-6">
      <h3 className="eyebrow mb-4 text-orange-700">{title}</h3>
      {children}
    </section>
  );
}

function Confirmation({
  result,
  form,
  attachments,
}: {
  result: LeadResult;
  form: FormState;
  attachments: AttachmentRecord[];
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-md border-2 border-success/40 bg-success/[0.06] p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15">
          <CheckCircle2 aria-hidden className="h-8 w-8 text-success" />
        </span>
        <h2 className="display-3 mt-5">Request received.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy/75">
          {result.message}
        </p>
        <p className="mt-5 font-mono text-sm tracking-wide text-navy/75">
          Reference {result.reference}
        </p>
      </div>

      <div className="mt-8 rounded-md border border-navy/12 bg-white p-6">
        <h2 className="font-display text-lg font-bold">What happens next</h2>
        <ol className="mt-4 flex flex-col gap-4">
          {[
            {
              title: "A specialist reads the request",
              body: `Routed to the ${result.routedTo === "urgent-desk" ? "urgent desk" : "specialist queue"} with everything you entered${attachments.length ? `, including ${attachments.length} attachment${attachments.length > 1 ? "s" : ""}` : ""}.`,
            },
            {
              title: "Fit and availability get verified",
              body: "Specifications are checked against what is actually on the shelf or obtainable — not against a demonstration catalog.",
            },
            {
              title: "You get an answer with the reasoning",
              body: `Contact ${form.preferredContact === "phone" ? "by phone" : form.preferredContact === "text" ? "by text" : "by email"}, with what fits, what it costs, and when it can be there.`,
            },
          ].map((step, i) => (
            <li key={step.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xs bg-navy font-display text-[0.75rem] font-bold text-amber">
                {i + 1}
              </span>
              <span>
                <span className="block font-display text-[0.9375rem] font-bold text-navy">
                  {step.title}
                </span>
                <span className="mt-1 block text-[0.9375rem] leading-relaxed text-navy/75">
                  {step.body}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <Notice kind="demo" className="mt-6">
        This is a prototype. Nothing was actually transmitted — no email was
        sent and no CRM record was created. Wire the LeadProvider to a real
        destination before launch.
      </Notice>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <AnchorButton href={`tel:${site.phoneRaw}`} variant="primary" size="lg">
          <Phone aria-hidden className="h-4 w-4" />
          Call {site.phone}
        </AnchorButton>
        <ButtonLink href="/products" variant="outline" size="lg">
          Back to products
        </ButtonLink>
        <ButtonLink href="/" variant="ghost" size="lg">
          <X aria-hidden className="h-4 w-4" />
          Done
        </ButtonLink>
      </div>
    </div>
  );
}

function buildDescription(profile: JobProfile): string {
  const parts: string[] = [];
  if (profile.diameterInches)
    parts.push(`${formatInches(profile.diameterInches)} hole`);
  if (profile.formation) parts.push(`through ${profile.formation}`);
  if (profile.circulation && profile.circulation !== "unknown")
    parts.push(`on ${profile.circulation.replace(/-/g, " ")} circulation`);
  if (profile.rig) parts.push(`running a ${profile.rig}`);
  if (profile.depthFeet) parts.push(`to about ${profile.depthFeet} ft`);

  const head = parts.length ? `${parts.join(", ")}.` : "";
  const opening = profile.freeText[0]?.trim() ?? "";
  const problem = profile.problem?.trim() ?? "";

  // The opening statement and the recorded problem are frequently the same
  // sentence — do not repeat it back to the buyer twice.
  const detail = problem && problem !== opening ? problem : opening;

  return [head, detail ? `In my own words: ${detail}` : ""]
    .filter(Boolean)
    .join("\n\n")
    .trim();
}
