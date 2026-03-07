import { motion } from "motion/react"
import { useState } from "react"
import Container from "@/shared/layout/Container"
import type { Language } from "@/shared/hooks/useLanguage"

type ContactSectionProps = {
  language: Language
}

type FormState = "idle" | "loading" | "success" | "error"

export default function ContactSection({ language }: ContactSectionProps) {
  const [formState, setFormState] = useState<FormState>("idle")
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const t = {
    badge:       language === "es" ? "Contacto"             : "Contact",
    title:       language === "es" ? "Hablemos"             : "Let's talk",
    subtitle:    language === "es"
      ? "¿Tienes un proyecto en mente o simplemente quieres saludar? Escríbeme y te respondo pronto."
      : "Have a project in mind or just want to say hi? Send me a message and I'll get back to you soon.",
    name:        language === "es" ? "Nombre"               : "Name",
    namePh:      language === "es" ? "Tu nombre"            : "Your name",
    email:       language === "es" ? "Correo electrónico"   : "Email address",
    emailPh:     language === "es" ? "tu@correo.com"        : "you@email.com",
    message:     language === "es" ? "Mensaje"              : "Message",
    messagePh:   language === "es" ? "¿En qué puedo ayudarte?" : "How can I help you?",
    send:        language === "es" ? "Enviar mensaje"        : "Send message",
    sending:     language === "es" ? "Enviando..."           : "Sending...",
    successTitle: language === "es" ? "¡Mensaje enviado!"   : "Message sent!",
    successSub:  language === "es"
      ? "Gracias por escribirme. Te responderé pronto."
      : "Thanks for reaching out. I'll get back to you soon.",
    errorMsg:    language === "es"
      ? "Ocurrió un error. Por favor intenta de nuevo."
      : "Something went wrong. Please try again.",
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setFormState("loading")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error("Failed")
      setFormState("success")
      setForm({ name: "", email: "", message: "" })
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
          {/* Header */}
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

          {/* Success state */}
          {formState === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-10 text-center"
            >
              {/* Checkmark */}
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
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">{t.successSub}</p>
              <button
                onClick={() => setFormState("idle")}
                className="mt-6 text-xs font-medium text-neutral-500 underline-offset-4 hover:underline dark:text-neutral-400"
              >
                {language === "es" ? "Enviar otro mensaje" : "Send another message"}
              </button>
            </motion.div>
          ) : (
            /* Form */
            <div className="rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-8 sm:p-10">
              <div className="space-y-5">
                {/* Name */}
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
                      className="w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-400 dark:border-white/10 dark:text-white dark:placeholder-neutral-500 dark:focus:border-white/30"
                    />
                  </div>

                  {/* Email */}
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
                      className="w-full rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-400 dark:border-white/10 dark:text-white dark:placeholder-neutral-500 dark:focus:border-white/30"
                    />
                  </div>
                </div>

                {/* Message */}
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
                    className="w-full resize-none rounded-xl border border-black/10 bg-transparent px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-neutral-400 dark:border-white/10 dark:text-white dark:placeholder-neutral-500 dark:focus:border-white/30"
                  />
                </div>

                {/* Error */}
                {formState === "error" && (
                  <p className="text-xs text-red-500">{t.errorMsg}</p>
                )}

                {/* Submit */}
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