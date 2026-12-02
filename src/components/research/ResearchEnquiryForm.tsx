import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { Turnstile } from "@marsidev/react-turnstile";
import type { TurnstileInstance } from "@marsidev/react-turnstile";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { sendTelegramMessage } from "@/lib/telegram";
import { whatsappUrl } from "@/lib/contact";
import WhatsAppIcon from "./WhatsAppIcon";
import { domainOptions, qualificationOptions, serviceOptions } from "./data";

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string;
const CAPTCHA_ENABLED = Boolean(TURNSTILE_SITE_KEY);
const COOLDOWN_SECONDS = 10;

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email is too long"),
  whatsapp: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .pipe(z.string().regex(/^\+?\d{10,15}$/, "Enter a valid WhatsApp number (10–15 digits, country code optional)")),
  qualification: z.string().min(1, "Select your academic qualification"),
  service: z.string().min(1, "Select a service"),
  domain: z.string().min(1, "Select a domain"),
  requirements: z
    .string()
    .trim()
    .min(20, "Please describe your requirements (at least 20 characters)")
    .max(2000, "Please keep it under 2000 characters"),
});

type FormData = z.input<typeof enquirySchema>;
type FieldErrors = Partial<Record<keyof FormData, string>>;

const emptyForm: FormData = {
  fullName: "",
  email: "",
  whatsapp: "",
  qualification: "",
  service: "",
  domain: "",
  requirements: "",
};

interface ResearchEnquiryFormProps {
  /** When `nonce` changes, the service field is set to `value` (used by section CTAs). */
  presetService?: { value: string; nonce: number };
}

const ResearchEnquiryForm = ({ presetService }: ResearchEnquiryFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => {
    if (presetService?.value) {
      setFormData((prev) => ({ ...prev, service: presetService.value }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setIsSubmitted(false);
    }
  }, [presetService?.value, presetService?.nonce]);

  const update = (name: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(false);

    if (honeypot) return; // bot

    const validation = enquirySchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0] as keyof FormData;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      const firstKey = Object.keys(fieldErrors)[0];
      if (firstKey) document.getElementById(`enq-${firstKey}`)?.focus();
      return;
    }

    if (CAPTCHA_ENABLED && !captchaToken) {
      toast({ title: "Verification required", description: "Please complete the CAPTCHA.", variant: "destructive" });
      return;
    }
    if (cooldown > 0) return;

    const d = validation.data;
    const message = `🎓 NEW RESEARCH & ACADEMIC ENQUIRY

👤 Name: ${d.fullName}
📧 Email: ${d.email}
📱 WhatsApp: ${d.whatsapp}
🏫 Qualification: ${d.qualification}
🛠 Service: ${d.service}
🧭 Domain: ${d.domain}
📝 Requirements: ${d.requirements}`;

    setIsSubmitting(true);
    try {
      await sendTelegramMessage(message);
      setIsSubmitted(true);
      setFormData(emptyForm);
      setErrors({});
      toast({ title: "Enquiry sent", description: "Our team has received your enquiry and will contact you." });
    } catch {
      setSubmitError(true);
      toast({
        title: "Enquiry not sent",
        description: "Something went wrong. Please try again or message us on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setCooldown(COOLDOWN_SECONDS);
      setCaptchaToken(null);
      turnstileRef.current?.reset();
    }
  };

  if (isSubmitted) {
    return (
      <div className="tech-card p-8 text-center" role="status" aria-live="polite">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Enquiry sent</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
          Thank you — your enquiry has been delivered to our team. We'll get in touch using the email or WhatsApp
          number you shared.
        </p>
        <Button variant="outline" onClick={() => setIsSubmitted(false)}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const fieldClass = (name: keyof FormData) =>
    cn("h-10 text-sm", errors[name] && "border-destructive focus-visible:ring-destructive");

  const errorText = (name: keyof FormData) =>
    errors[name] ? (
      <p id={`enq-${name}-error`} className="text-xs text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const a11y = (name: keyof FormData) => ({
    id: `enq-${name}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `enq-${name}-error` : undefined,
  });

  const selectField = (name: "qualification" | "service" | "domain", label: string, options: string[], placeholder: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={`enq-${name}`} className="text-xs">
        {label} <span className="text-destructive">*</span>
      </Label>
      <Select value={formData[name]} onValueChange={(v) => update(name, v)}>
        <SelectTrigger {...a11y(name)} className={fieldClass(name)}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="bg-card border-border max-h-72">
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {errorText(name)}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="tech-card p-5 sm:p-7 space-y-5" aria-label="Research and academic enquiry form">
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="absolute -left-[9999px] opacity-0 pointer-events-none"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="enq-fullName" className="text-xs">
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            {...a11y("fullName")}
            autoComplete="name"
            value={formData.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Your full name"
            maxLength={100}
            className={fieldClass("fullName")}
          />
          {errorText("fullName")}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="enq-email" className="text-xs">
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            {...a11y("email")}
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
            maxLength={255}
            className={fieldClass("email")}
          />
          {errorText("email")}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="enq-whatsapp" className="text-xs">
            WhatsApp Number <span className="text-destructive">*</span>
          </Label>
          <Input
            {...a11y("whatsapp")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={formData.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="Include country code, e.g. +91"
            maxLength={20}
            className={fieldClass("whatsapp")}
          />
          {errorText("whatsapp")}
        </div>

        {selectField("qualification", "Academic Qualification", qualificationOptions, "Select qualification")}
        {selectField("service", "Select Service", serviceOptions, "Select a service")}

        <div className="sm:col-span-2">{selectField("domain", "Select Domain", domainOptions, "Select a domain")}</div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="enq-requirements" className="text-xs">
            Briefly Describe Your Requirements <span className="text-destructive">*</span>
          </Label>
          <Textarea
            {...a11y("requirements")}
            value={formData.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            placeholder="Tell us about your project, research topic, internship or training needs, and any timelines."
            rows={5}
            maxLength={2000}
            className={cn("text-sm resize-none", errors.requirements && "border-destructive focus-visible:ring-destructive")}
          />
          <div className="flex justify-between gap-4">
            {errorText("requirements") ?? <span />}
            <span className="text-[11px] text-muted-foreground tabular-nums">{formData.requirements.length}/2000</span>
          </div>
        </div>
      </div>

      {CAPTCHA_ENABLED && (
        <Turnstile
          ref={turnstileRef}
          siteKey={TURNSTILE_SITE_KEY}
          onSuccess={(token) => setCaptchaToken(token)}
          onExpire={() => setCaptchaToken(null)}
          onError={() => setCaptchaToken(null)}
          options={{ theme: "auto", size: "flexible" }}
        />
      )}

      {submitError && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm">
          <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-foreground/80">
            Your enquiry could not be sent. Please try again in a moment, or{" "}
            <a
              href={whatsappUrl("Hello CodeNestLabs, I have an enquiry about Research & Academic Assistance.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-2"
            >
              message us on WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full glow-box"
        disabled={isSubmitting || cooldown > 0 || (CAPTCHA_ENABLED && !captchaToken)}
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Sending...
          </span>
        ) : cooldown > 0 ? (
          <span>Please wait {cooldown}s</span>
        ) : (
          <span className="flex items-center gap-2">
            Submit Enquiry <Send className="w-4 h-4" />
          </span>
        )}
      </Button>

      <p className="text-[11px] text-muted-foreground text-center">
        Prefer chatting?{" "}
        <a
          href={whatsappUrl("Hello CodeNestLabs, I have an enquiry about Research & Academic Assistance.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#1fa855] hover:underline"
        >
          <WhatsAppIcon className="w-3 h-3" /> Message us on WhatsApp
        </a>
      </p>
    </form>
  );
};

export default ResearchEnquiryForm;
