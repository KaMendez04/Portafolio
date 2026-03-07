import { motion } from "motion/react"
import { useState } from "react"
import Container from "@/shared/layout/Container"
import type { Language } from "@/shared/hooks/useLanguage"
import { supabase } from "@/lib/supabaseClient"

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
    badge: language === "es" ? "Contacto" : "Contact",
    title: language === "es" ? "Hablemos" : "Let's talk",
    subtitle:
      language === "es"
        ? "¿Tienes un proyecto en mente o simplemente quieres saludar? Escríbeme y te respondo pronto."
        : "Have a project in mind or just want to say hi? Send me a message and I'll get back to you soon.",
    name: language === "es" ? "Nombre" : "Name",
    namePh: language === "es" ? "Tu nombre" : "Your name",
    email: language === "es" ? "Correo electrónico" : "Email address",
    emailPh: language === "es" ? "tu@correo.com" : "you@email.com",
    message: language === "es" ? "Mensaje" : "Message",
    messagePh:
      language === "es" ? "¿En qué puedo ayudarte?" : "How can I help you?",
    send: language === "es" ? "Enviar mensaje" : "Send message",
    sending: language === "es" ? "Enviando..." : "Sending...",
    successTitle: language === "es" ? "¡Mensaje enviado!" : "Message sent!",
    successSub:
      language === "es"
        ? "Gracias por escribirme. Te responderé pronto."
        : "Thanks for reaching out. I'll get back to you soon.",
    errorMsg:
      language === "es"
        ? "Ocurrió un error. Por favor intenta de nuevo."
        : "Something went wrong. Please try again.",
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
    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/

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
      nextValue = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, "")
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

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    if (!validateForm()) return

    setFormState("loading")

    try {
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

  return (
    <section className="pb-28 pt-24 sm:pt-28 lg:pt-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl"
        >
          <div className="mb-12 text-center">
            <span className="rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              {t.badge}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {t.title}
            </h2>
            <p className="mt-4 text-sm text-neutral-600 sm:text-base dark:text-neutral-300">
              {t.subtitle}
            </p>
          </div>

          {formState === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-10 text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-950 dark:bg-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white dark:text-neutral-950"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-neutral-950 dark:text-white">
                {t.successTitle}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {t.successSub}
              </p>

              <button
                onClick={() => setFormState("idle")}
                className="mt-6 text-xs font-medium text-neutral-500 underline-offset-4 hover:underline dark:text-neutral-400"
              >
                {t.sendAnother}
              </button>
            </motion.div>
          ) : (
            <div className="rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-8 sm:p-10">
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      {t.name}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t.namePh}
                      autoComplete="name"
                      className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition dark:text-white dark:placeholder-neutral-500 ${
                        errors.name
                          ? "border-red-500 focus:border-red-500 dark:border-red-500 dark:focus:border-red-500"
                          : "border-black/10 focus:border-neutral-400 dark:border-white/10 dark:focus:border-white/30"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      {t.email}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t.emailPh}
                      autoComplete="email"
                      className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition dark:text-white dark:placeholder-neutral-500 ${
                        errors.email
                          ? "border-red-500 focus:border-red-500 dark:border-red-500 dark:focus:border-red-500"
                          : "border-black/10 focus:border-neutral-400 dark:border-white/10 dark:focus:border-white/30"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {t.message}
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t.messagePh}
                    rows={5}
                    className={`w-full resize-none rounded-xl border bg-transparent px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition dark:text-white dark:placeholder-neutral-500 ${
                      errors.message
                        ? "border-red-500 focus:border-red-500 dark:border-red-500 dark:focus:border-red-500"
                        : "border-black/10 focus:border-neutral-400 dark:border-white/10 dark:focus:border-white/30"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                {formState === "error" && (
                  <p className="text-xs text-red-500">{t.errorMsg}</p>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={formState === "loading"}
                  className="w-full rounded-xl bg-neutral-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                >
                  {formState === "loading" ? t.sending : t.send}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  )
}