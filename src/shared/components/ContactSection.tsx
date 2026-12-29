import { Linkedin, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/shared/ui/buttonVariants"
import { useState } from "react"
import { EMAIL, LINKEDIN_URL } from "@/shared/data/links"
import Button from "@/shared/ui/Button"
import SectionTitle from "@/shared/ui/SectionTitle"
import type { Language } from "@/shared/hooks/useLanguage"

type ContactSectionProps = {
  language: Language
}

type FormState = "idle" | "loading" | "success" | "error"

type Errors = {
  name: string
  email: string
  message: string
}

export default function ContactSection({ language }: ContactSectionProps) {
  const [formState, setFormState] = useState<FormState>("idle")
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({ name: "", email: "", message: "" })

  const t = {
    title: language === "es" ? "Hablemos" : "Let's talk",
    subtitle:
      language === "es"
        ? "¿Buscas a alguien para tu equipo o tienes un proyecto en mente? Escríbeme por aquí o por LinkedIn."
        : "Hiring for your team, or have a project in mind? Write to me here or on LinkedIn.",
    name: language === "es" ? "Nombre" : "Name",
    namePh: language === "es" ? "Tu nombre" : "Your name",
    email: language === "es" ? "Correo electrónico" : "Email address",
    emailPh: language === "es" ? "tu@correo.com" : "you@email.com",
    message: language === "es" ? "Mensaje" : "Message",
    messagePh:
      language === "es" ? "Cuéntame sobre el puesto o el proyecto" : "Tell me about the role or project",
    send: language === "es" ? "Enviar mensaje" : "Send message",
    sending: language === "es" ? "Enviando..." : "Sending...",
    successTitle: language === "es" ? "¡Mensaje enviado!" : "Message sent!",
    successSub:
      language === "es"
        ? "Gracias por escribirme. Te responderé pronto."
        : "Thanks for reaching out. I'll get back to you soon.",
    errorMsg:
      language === "es"
        ? "El mensaje no se envió. Intenta de nuevo o escríbeme por LinkedIn."
        : "The message was not sent. Try again or write to me on LinkedIn.",
    nameRequired:
      language === "es" ? "El nombre es obligatorio." : "Name is required.",
    nameInvalid:
      language === "es"
        ? "El nombre solo puede contener letras y espacios."
        : "Name can only contain letters and spaces.",
    emailRequired:
      language === "es" ? "El correo es obligatorio." : "Email is required.",
    emailInvalid:
      language === "es"
        ? "Ingresa un correo válido."
        : "Please enter a valid email.",
    messageRequired:
      language === "es" ? "El mensaje es obligatorio." : "Message is required.",
    sendAnother:
      language === "es" ? "Enviar otro mensaje" : "Send another message",
  }

  const validateName = (value: string) => {
    const trimmed = value.trim()
    const nameRegex = /^[\p{L}\s.'’-]+$/u

    if (!trimmed) return t.nameRequired
    if (!nameRegex.test(trimmed)) return t.nameInvalid
    return ""
  }

  const validateEmail = (value: string) => {
    const trimmed = value.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!trimmed) return t.emailRequired
    if (!emailRegex.test(trimmed)) return t.emailInvalid
    return ""
  }

  const validateMessage = (value: string) => {
    if (!value.trim()) return t.messageRequired
    return ""
  }

  const validateForm = () => {
    const newErrors: Errors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      message: validateMessage(form.message),
    }

    setErrors(newErrors)

    return !newErrors.name && !newErrors.email && !newErrors.message
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    let nextValue = value

    if (name === "name") {
      nextValue = value.replace(/[^\p{L}\s.'’-]/gu, "")
    }

    setForm((prev) => ({ ...prev, [name]: nextValue }))

    setErrors((prev) => ({
      ...prev,
      [name]:
        name === "name"
          ? validateName(nextValue)
          : name === "email"
            ? validateEmail(nextValue)
            : validateMessage(nextValue),
    }))

    if (formState === "error") {
      setFormState("idle")
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) return

    setFormState("loading")

    try {
      // Supabase solo se descarga cuando alguien envía el formulario
      const { supabase } = await import("@/lib/supabaseClient")
      const res = await supabase.functions.invoke("contact", {
        body: {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        },
      })

      if (res.error) throw new Error("Failed")

      setFormState("success")
      setForm({ name: "", email: "", message: "" })
      setErrors({ name: "", email: "", message: "" })
    } catch {
      setFormState("error")
    }
  }

  const fieldClass = (invalid: boolean) =>
    cn(
      "w-full rounded-xl border bg-card px-4 py-3 placeholder:text-soft/80",
      invalid ? "border-red-600 dark:border-red-400" : "border-line focus:border-ink",
    )

  const errorText = (field: keyof Errors) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
        {errors[field]}
      </p>
    ) : null

  const fieldProps = (field: keyof Errors) => ({
    id: `contact-${field}`,
    name: field,
    value: form[field],
    onChange: handleChange,
    className: fieldClass(!!errors[field]),
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  })

  return (
    <section id="contacto" className="mt-28 grid scroll-mt-28 gap-10 border-t border-line py-20 sm:mt-36 sm:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <div>
        <SectionTitle title={t.title} description={t.subtitle} />
        <a href={`mailto:${EMAIL}`} className="mt-7 flex w-fit items-center gap-2 font-medium underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink">
          <Mail size={18} aria-hidden />
          {EMAIL}
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "secondary", className: "mt-6" })}
        >
          <Linkedin size={17} aria-hidden />
          LinkedIn
        </a>
      </div>

      {formState === "success" ? (
        <div role="status" className="self-start rounded-3xl bg-wash p-8">
          <h3 className="text-2xl font-semibold">{t.successTitle}</h3>
          <p className="mt-2 text-soft">{t.successSub}</p>
          <Button variant="secondary" className="mt-6" onClick={() => setFormState("idle")}>
            {t.sendAnother}
          </Button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block font-medium">{t.name}</label>
              <input type="text" placeholder={t.namePh} autoComplete="name" {...fieldProps("name")} />
              {errorText("name")}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block font-medium">{t.email}</label>
              <input type="email" placeholder={t.emailPh} autoComplete="email" {...fieldProps("email")} />
              {errorText("email")}
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1.5 block font-medium">{t.message}</label>
            <textarea rows={5} placeholder={t.messagePh} {...fieldProps("message")} />
            {errorText("message")}
          </div>
          {formState === "error" ? (
            <p role="alert" className="text-red-700 dark:text-red-400">{t.errorMsg}</p>
          ) : null}
          <Button type="submit" size="lg" disabled={formState === "loading"}>
            {formState === "loading" ? t.sending : t.send}
          </Button>
        </form>
      )}
    </section>
  )
}
