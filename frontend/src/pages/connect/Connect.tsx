import Magnet from "../../components/Magnet";
import { useEffect, useRef, useState } from "react";
import { contactLinks } from "../../constants/contactLinks";
import toast from "react-hot-toast";
import Turnstile, { type TurnstileHandle } from "../../components/Turnstile";
import { track } from "../../lib/analytics";

const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

type ConnectForm = {
  name: string;
  email: string;
  message: string;
  // Honeypot, hidden from people. Bots that fill it in are ignored by the backend.
  website: string;
};

// Same rules as the backend (POST /connection), so a message that passes here is accepted there.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

function validate(form: ConnectForm): FieldErrors {
  const errors: FieldErrors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Please enter your name";
  else if (name.length > 100) errors.name = "Name must be 100 characters or fewer";

  if (!email) errors.email = "Please enter your email address";
  else if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = "Please enter a valid email address";

  if (!message) errors.message = "Please write a message";
  else if (message.length > 5000) errors.message = "Message must be 5000 characters or fewer";

  return errors;
}

const inputBase =
  "w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-[box-shadow,border-color] focus:ring-2";
const inputClass = (invalid: boolean) =>
  `${inputBase} ${invalid ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/20" : "border-white/10 focus:border-emerald-600/40 focus:ring-emerald-600/20"}`;

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} role="alert" className="text-xs text-red-400">
      {message}
    </p>
  ) : null;
}

export default function Connect() {
  const [form, setForm] = useState<ConnectForm>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  // Errors only appear after the first submit, then update as the visitor fixes each field.
  const [submitted, setSubmitted] = useState(false);
  const errors: FieldErrors = submitted ? validate(form) : {};
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const successTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearSuccessTimeout() {
    if (successTimeoutRef.current !== null) {
      clearTimeout(successTimeoutRef.current);
      successTimeoutRef.current = null;
    }
  }

  useEffect(() => {
    return () => clearSuccessTimeout();
  }, []);

  function updateField<K extends keyof ConnectForm>(key: K, value: ConnectForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }


  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const toastOptions = {
      position: "bottom-right" as const,
    };
    const successToastClass =
      "bg-emerald-100! border! border-emerald-600! text-emerald-600! px-4! py-3! rounded-xl! text-sm! font-medium!";
    const errorToastClass =
      "bg-red-100! border! border-red-600! text-red-600! px-4! py-3! rounded-xl! text-sm! font-medium!";

    setSubmitted(true);
    const found = validate(form);
    const firstInvalid = (["name", "email", "message"] as const).find((field) => found[field]);
    if (firstInvalid) {
      document.getElementById(`connect-${firstInvalid}`)?.focus();
      return;
    }

    if (!turnstileToken) {
      toast.error("Please complete the verification", {
        ...toastOptions,
        className: errorToastClass,
      });
      return;
    }

    clearSuccessTimeout();
    setIsLoading(true);

    const payload = { ...form, turnstileToken };

    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/connection`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        // The backend sends a readable reason, e.g. when the rate limit is hit.
        const { error } = await res.json().catch(() => ({ error: undefined }));
        throw new Error(error ?? "Failed to send message");
      }

      track("message_sent");
      toast.success("Message sent successfully", {
        ...toastOptions,
        className: successToastClass,
      });
      setIsSuccess(true);
      setForm({ name: "", email: "", message: "", website: "" });
      setSubmitted(false);
      successTimeoutRef.current = setTimeout(() => {
        setIsSuccess(false);
        successTimeoutRef.current = null;
      }, 10000);
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : "Failed to send message", {
        ...toastOptions,
        className: errorToastClass,
      });
    } finally {
      // Turnstile tokens are single-use, so get a fresh one for the next submit.
      turnstileRef.current?.reset();
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-fit">
        <h2 className="text-3xl font-semibold text-text w-fit">
          Connect<span className="text-emerald-600 text-5xl">.</span>
        </h2>
      </div>

      <div className="bg-neutral-900 dark:border dark:border-text/10 rounded-3xl sm:p-10 p-5">
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-10">
            {/* Left Side */}
            <div className="flex flex-col gap-10">
                <p className="sm:text-3xl text-2xl sm:leading-10 font-forum text-white">
                    Let's connect and discuss technology, frontend development, or potential opportunities.
                </p>
                {/* Contact Links */}
                <div className="flex gap-5 items-center">
                    {contactLinks.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="flex items-center gap-2 text-sm text-white/80 p-2 rounded-lg border border-white/10 group hover:bg-emerald-600 transition-colors duration-500">
                            <link.icon className="w-4 h-4 text-white" />
                        </a>
                    ))}
                </div>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-1.5">
                <label htmlFor="connect-name" className="text-sm text-white/80">
                    Name
                </label>
                <input
                    id="connect-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className={inputClass(!!errors.name)}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "connect-name-error" : undefined}
                />
                <FieldError id="connect-name-error" message={errors.name} />
                </div>

                <div className="flex flex-col gap-1.5">
                <label htmlFor="connect-email" className="text-sm text-white/80">
                    Email
                </label>
                <input
                    id="connect-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={inputClass(!!errors.email)}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "connect-email-error" : undefined}
                />
                <FieldError id="connect-email-error" message={errors.email} />
                </div>

                <div className="flex flex-col gap-1.5">
                <label htmlFor="connect-message" className="text-sm text-white/80">
                    Message
                </label>
                <textarea
                    id="connect-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    className={`${inputClass(!!errors.message)} min-h-[120px] resize-none`}
                    placeholder="Please enter your message here"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "connect-message-error" : undefined}
                />
                <FieldError id="connect-message-error" message={errors.message} />
                </div>

                <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    value={form.website}
                    onChange={(e) => updateField("website", e.target.value)}
                    className="absolute -left-[9999px] h-px w-px opacity-0"
                />

                {turnstileSiteKey && (
                    <Turnstile
                        ref={turnstileRef}
                        siteKey={turnstileSiteKey}
                        theme="dark"
                        onToken={setTurnstileToken}
                    />
                )}

                <div className="flex sm:flex-row sm:items-center flex-col justify-end items-end gap-3">
                    {
                        isSuccess &&
                            <p className="text-sm text-emerald-600 sm:order-1 order-2">Thank you for your message! I'll get back to you soon.</p>
                    }
                    <Magnet padding={30} maxOffset={8} disabled={isLoading || !turnstileToken} wrapperClassName="sm:order-2 order-1">
                    <button
                    type="submit"
                    className="mt-1 w-32 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading || !turnstileToken}
                    >
                    { isLoading ? "Sending..." : "Connect" }
                    </button>
                    </Magnet>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
}
