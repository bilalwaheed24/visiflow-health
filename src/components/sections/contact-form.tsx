"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLegalModals } from "@/components/shared/legal-modals-provider";
import { specialties } from "@/data/specialties";
import { site } from "@/config/site";
import {
  contactFormSchema,
  claimVolumeOptions,
  type ContactFormValues,
} from "@/lib/validations";

type SubmitState = "idle" | "sending" | "success" | "error";

const MIN_SUBMIT_INTERVAL_MS = 30_000;

export function ContactForm() {
  const { openLegal } = useLegalModals();
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const lastSubmitRef = useRef(0);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      organization: "",
      specialty: "",
      claimVolume: "",
      subject: "",
      message: "",
      smsConsent: false,
      privacyConsent: false,
      company: "",
    },
  });

  const specialtyValue = watch("specialty");
  const claimVolumeValue = watch("claimVolume");
  const privacyConsent = watch("privacyConsent");
  const smsConsent = watch("smsConsent");

  const onSubmit = async (values: ContactFormValues) => {
    const now = Date.now();
    if (now - lastSubmitRef.current < MIN_SUBMIT_INTERVAL_MS) {
      setState("error");
      setErrorMessage("Please wait a moment before submitting again.");
      return;
    }

    setState("sending");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      lastSubmitRef.current = now;
      setState("success");
      reset();
    } catch {
      setState("error");
      setErrorMessage(
        "Something went wrong sending your message. Please try again or call us directly."
      );
    }
  };

  if (state === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col items-center justify-center rounded-[14px] border border-mint-border bg-white p-10 text-center shadow-[0_1px_3px_rgba(16,24,40,0.06)]"
      >
        <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden="true" />
        <p className="mt-4 text-xl font-bold">Thanks — we&apos;ve received your message.</p>
        <p className="mt-2 text-lg text-muted-foreground">
          A Visiflow specialist will contact you within one business day.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 border-primary text-primary"
          onClick={() => setState("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[14px] border border-mint-border bg-white p-8 shadow-[0_1px_3px_rgba(16,24,40,0.06)]"
    >
      {/* Honeypot field — hidden from sighted users, catches bots that autofill all inputs */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <div className="grid gap-5">
        <div>
          <Label htmlFor="name">Your Name *</Label>
          <Input
            id="name"
            className="mt-1.5 min-h-[48px]"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="phone">Your Phone *</Label>
            <Input
              id="phone"
              type="tel"
              className="mt-1.5 min-h-[48px]"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              {...register("phone")}
            />
            {errors.phone && (
              <p id="phone-error" role="alert" className="mt-1.5 text-sm text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="email">Your Email *</Label>
            <Input
              id="email"
              type="email"
              className="mt-1.5 min-h-[48px]"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1.5 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="organization">Practice / Organization</Label>
          <Input
            id="organization"
            className="mt-1.5 min-h-[48px]"
            {...register("organization")}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="specialty">Specialty</Label>
            <Select
              value={specialtyValue}
              onValueChange={(value) => setValue("specialty", value)}
            >
              <SelectTrigger id="specialty" className="mt-1.5 min-h-[48px] w-full">
                <SelectValue placeholder="Select a specialty" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="claimVolume">Monthly Claim Volume</Label>
            <Select
              value={claimVolumeValue}
              onValueChange={(value) => setValue("claimVolume", value)}
            >
              <SelectTrigger id="claimVolume" className="mt-1.5 min-h-[48px] w-full">
                <SelectValue placeholder="Select a range" />
              </SelectTrigger>
              <SelectContent>
                {claimVolumeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" className="mt-1.5 min-h-[48px]" {...register("subject")} />
        </div>

        <div>
          <Label htmlFor="message">Your Message *</Label>
          <Textarea
            id="message"
            rows={5}
            className="mt-1.5"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.message.message}
            </p>
          )}
          <p className="mt-2 flex items-start gap-1.5 text-sm font-medium text-muted-foreground">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            Please do not include patient health information (PHI) in this form.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <Checkbox
            id="smsConsent"
            checked={smsConsent}
            onCheckedChange={(checked) => setValue("smsConsent", checked === true)}
            className="mt-1"
          />
          <div>
            <Label htmlFor="smsConsent" className="text-sm font-medium leading-normal">
              I agree to receive SMS updates from Visiflow Health LLC
            </Label>
            <p className="mt-1 text-[13px] leading-[1.5] text-muted-foreground">
              By opting in for text messages, you agree to receive appointment
              reminders and important updates from Visiflow Health LLC at the
              number provided. Message frequency varies. Msg &amp; data rates
              may apply. Reply HELP – {site.phone} for help. Reply STOP to
              unsubscribe. View our{" "}
              <button
                type="button"
                onClick={() => openLegal("terms")}
                className="underline underline-offset-2 hover:text-primary"
              >
                Terms &amp; Conditions
              </button>{" "}
              and{" "}
              <button
                type="button"
                onClick={() => openLegal("privacy")}
                className="underline underline-offset-2 hover:text-primary"
              >
                Privacy Policy
              </button>{" "}
              for more help.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Checkbox
            id="privacyConsent"
            checked={privacyConsent === true}
            onCheckedChange={(checked) => setValue("privacyConsent", checked === true)}
            aria-invalid={!!errors.privacyConsent}
            aria-describedby={errors.privacyConsent ? "privacy-error" : undefined}
            className="mt-1"
          />
          <div>
            <Label htmlFor="privacyConsent" className="text-sm font-medium leading-normal">
              I agree to the{" "}
              <button
                type="button"
                onClick={() => openLegal("privacy")}
                className="underline underline-offset-2 hover:text-primary"
              >
                Privacy Policy
              </button>{" "}
              *
            </Label>
            {errors.privacyConsent && (
              <p id="privacy-error" role="alert" className="mt-1 text-sm text-red-600">
                {errors.privacyConsent.message}
              </p>
            )}
          </div>
        </div>

        {state === "error" && errorMessage && (
          <p role="alert" className="text-sm text-red-600">
            {errorMessage}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={state === "sending"}
          className="min-h-[52px] w-full bg-primary text-base hover:bg-primary-hover"
        >
          {state === "sending" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            "Get Started"
          )}
        </Button>
      </div>
    </form>
  );
}
