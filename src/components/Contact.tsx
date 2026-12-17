import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  Copy,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { profile } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SpotlightCard } from './ui/SpotlightCard';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormField = keyof FormValues;
type FormErrors = Partial<Record<FormField, string>>;

const EMPTY_FORM: FormValues = { name: '', email: '', subject: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD_ORDER: FormField[] = ['name', 'email', 'subject', 'message'];

function validateField(field: FormField, rawValue: string): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case 'name':
      if (!value) return 'Please enter your name.';
      if (value.length < 2) return 'Your name should contain at least 2 characters.';
      return undefined;
    case 'email':
      if (!value) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email address.';
      return undefined;
    case 'subject':
      if (!value) return 'Please add a subject.';
      if (value.length < 3) return 'Your subject should contain at least 3 characters.';
      return undefined;
    case 'message':
      if (!value) return 'Please write a message.';
      if (value.length < 20) return 'Tell me a little more — at least 20 characters.';
      return undefined;
  }
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of FIELD_ORDER) {
    const message = validateField(field, values[field]);
    if (message) errors[field] = message;
  }
  return errors;
}

interface FieldErrorProps {
  id: string;
  message?: string;
}

function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <p id={id} className="field-error" role="alert">
      <CircleAlert size={12} className="flex-none" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

interface ContactFieldProps {
  field: FormField;
  label: string;
  type?: string;
  placeholder: string;
  autoComplete?: string;
  icon: ReactNode;
  value: string;
  error?: string;
  multiline?: boolean;
  onChange: (field: FormField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (field: FormField) => () => void;
}

function ContactField({
  field,
  label,
  type = 'text',
  placeholder,
  autoComplete,
  icon,
  value,
  error,
  multiline = false,
  onChange,
  onBlur,
}: ContactFieldProps) {
  const inputId = `contact-${field}`;
  const errorId = `${inputId}-error`;
  const sharedClass = 'field-input field-input--icon';

  return (
    <div>
      <label htmlFor={inputId} className="field-label">
        <span>
          {label} <span className="text-highlight" aria-hidden="true">*</span>
        </span>
      </label>

      <div className={`field-input-wrap ${multiline ? 'field-input-wrap--textarea' : ''}`}>
        <span className="field-input-wrap__icon" aria-hidden="true">
          {icon}
        </span>

        {multiline ? (
          <textarea
            id={inputId}
            name={field}
            rows={5}
            className={sharedClass}
            placeholder={placeholder}
            value={value}
            onChange={onChange(field)}
            onBlur={onBlur(field)}
            maxLength={2000}
            required
            aria-required="true"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
        ) : (
          <input
            id={inputId}
            name={field}
            type={type}
            className={sharedClass}
            placeholder={placeholder}
            value={value}
            onChange={onChange(field)}
            onBlur={onBlur(field)}
            autoComplete={autoComplete}
            maxLength={field === 'message' ? 2000 : 160}
            required
            aria-required="true"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
        )}
      </div>

      <FieldError id={errorId} message={error} />
    </div>
  );
}

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy method.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand('copy');
    textarea.remove();
    return succeeded;
  } catch {
    return false;
  }
}

function openMailClient(href: string) {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    const succeeded = await writeToClipboard(profile.email);
    if (!succeeded) return;

    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const handleChange =
    (field: FormField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((previous) => ({ ...previous, [field]: nextValue }));

      if (submitted) {
        setSubmitted(false);
        setMailtoHref('');
      }

      // Once a field has been touched/validated, update its feedback live.
      if (errors[field]) {
        setErrors((previous) => ({
          ...previous,
          [field]: validateField(field, nextValue),
        }));
      }
    };

  const handleBlur = (field: FormField) => () => {
    // Only show an error on blur when the visitor has already typed something.
    if (!values[field].trim()) return;
    setErrors((previous) => ({
      ...previous,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );
    const href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setMailtoHref(href);
    setSubmitted(true);
    openMailClient(href);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section section-band relative overflow-hidden"
    >
      <div
        className="orb orb--violet bottom-[-16rem] left-[-10rem] h-[26rem] w-[26rem] opacity-60"
        aria-hidden="true"
      />
      <div
        className="orb orb--cyan right-[-10rem] top-[-10rem] h-[24rem] w-[24rem] opacity-50"
        aria-hidden="true"
      />

      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Invitation & contact details */}
          <div className="lg:col-span-5">
            <SectionHeading
              titleId="contact-heading"
              align="stacked"
              className="mb-6"
              index="06"
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something <span className="gradient-text">meaningful.</span>
                </>
              }
            />

            <Reveal delay={0.08}>
              <p className="max-w-lg text-[0.97rem] leading-[1.8] text-secondary">
                I&apos;m looking for a 4–6 month PFE internship starting February 2027. If
                you&apos;re looking for a curious, rigorous and motivated software engineering
                student — or simply want to exchange ideas — I&apos;d love to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-6">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-border bg-[var(--surface)] px-4 py-3 shadow-[inset_0_1px_0_var(--card-highlight)] backdrop-blur-xl">
                <span className="pulse-dot" aria-hidden="true" />
                <span>
                  <span className="block font-display text-[0.86rem] font-semibold tracking-[-0.01em] text-ink">
                    Available from February 2027
                  </span>
                  <span className="mt-0.5 block text-[0.75rem] text-muted">
                    PFE internship · 4–6 months · Morocco
                  </span>
                </span>
              </div>
            </Reveal>

            <div className="mt-7 flex flex-col gap-2.5">
              {/* Email + copy */}
              <Reveal delay={0.18}>
                <div className="spotlight-card contact-tile">
                  <span className="contact-tile__icon">
                    <Mail size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="contact-tile__label block">Email</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="contact-tile__value block transition-colors hover:text-[var(--highlight)]"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="icon-btn icon-btn--sm"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                    title={copied ? 'Copied!' : 'Copy email address'}
                  >
                    {copied ? (
                      <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    ) : (
                      <Copy size={14} strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </Reveal>

              {/* Phone */}
              <Reveal delay={0.22}>
                <a href={profile.phoneHref} className="spotlight-card contact-tile">
                  <span className="contact-tile__icon">
                    <Phone size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="contact-tile__label block">Phone</span>
                    <span className="contact-tile__value block">{profile.phoneDisplay}</span>
                  </div>
                </a>
              </Reveal>

              {/* LinkedIn */}
              <Reveal delay={0.26}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spotlight-card contact-tile"
                >
                  <span className="contact-tile__icon">
                    <FaLinkedinIn size={16} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="contact-tile__label block">LinkedIn</span>
                    <span className="contact-tile__value block">
                      {profile.linkedinDisplay}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </div>
                  <ArrowUpRight size={16} className="flex-none text-muted" aria-hidden="true" />
                </a>
              </Reveal>

              {/* GitHub */}
              <Reveal delay={0.3}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spotlight-card contact-tile"
                >
                  <span className="contact-tile__icon">
                    <FaGithub size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="contact-tile__label block">GitHub</span>
                    <span className="contact-tile__value block">
                      {profile.githubDisplay}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </div>
                  <ArrowUpRight size={16} className="flex-none text-muted" aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.16} className="lg:col-span-7">
            <SpotlightCard className="p-5 sm:p-7 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.025em] text-ink sm:text-[1.35rem]">
                    Send a message
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] leading-relaxed text-secondary">
                    Tell me about your internship opportunity, project or team.
                  </p>
                </div>
                <span className="icon-tile hidden sm:grid">
                  <Send size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <ContactField
                    field="name"
                    label="Name"
                    placeholder="Your full name"
                    autoComplete="name"
                    icon={<User size={16} strokeWidth={1.8} />}
                    value={values.name}
                    error={errors.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <ContactField
                    field="email"
                    label="Email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    icon={<Mail size={16} strokeWidth={1.8} />}
                    value={values.email}
                    error={errors.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mt-4">
                  <ContactField
                    field="subject"
                    label="Subject"
                    placeholder="PFE internship opportunity"
                    autoComplete="off"
                    icon={<FileText size={16} strokeWidth={1.8} />}
                    value={values.subject}
                    error={errors.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mt-4">
                  <ContactField
                    field="message"
                    label="Message"
                    placeholder="Hello Imane, I'd love to talk about…"
                    icon={<MessageSquare size={16} strokeWidth={1.8} />}
                    value={values.message}
                    error={errors.message}
                    multiline
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[17rem] text-[0.72rem] leading-relaxed text-muted">
                    This form opens your default email app with the message pre-filled. No data
                    is stored on this site.
                  </p>
                  <button type="submit" className="btn btn-primary w-full sm:w-auto">
                    <span>Send message</span>
                    <Send size={16} strokeWidth={2} className="btn-arrow" aria-hidden="true" />
                  </button>
                </div>

                {submitted ? (
                  <motion.div
                    className="form-success mt-5 rounded-2xl p-4 sm:p-5"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="form-success__icon" aria-hidden="true">
                        <Check size={18} strokeWidth={2.4} />
                      </span>
                      <div>
                        <p className="font-display text-[0.98rem] font-semibold tracking-[-0.01em] text-ink">
                          Your message is ready to send.
                        </p>
                        <p className="mt-1 text-[0.84rem] leading-relaxed text-secondary">
                          Your email app should have opened with the details pre-filled. If not,{' '}
                          <a
                            href={mailtoHref}
                            className="font-medium text-highlight underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-3)]"
                          >
                            open the email draft
                          </a>{' '}
                          or write directly to{' '}
                          <a
                            href={`mailto:${profile.email}`}
                            className="font-medium text-highlight underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-3)]"
                          >
                            {profile.email}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
