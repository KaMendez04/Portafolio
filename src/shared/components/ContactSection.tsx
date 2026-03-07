import { motion } from "motion/react"
import { useState } from "react"
import type { Language } from "@/shared/hooks/useLanguage"
import { supabase } from "@/lib/supabaseClient"

type ContactSectionProps = {
  language: Language
}

type FormData = {
  name: string
  email: string
  message: string
}

type FormErrors = {
  name: string
  email: string
  message: string
}

const initialFormData: FormData = {
  name: "",
  email: "",
  message: "",
}

const initialErrors: FormErrors = {
  name: "",
  email: "",
  message: "",
}

export default function ContactSection({ language }: ContactSectionProps) {
  const isEs = language === "es"

  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>(initialErrors)
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const validateField = (name: keyof FormData, value: string) => {
    const trimmedValue = value.trim()

    switch (name) {
      case "name":
        if (!trimmedValue) {
          return isEs ? "El nombre es obligatorio." : "Name is required."
        }
        if (!nameRegex.test(trimmedValue)) {
          return isEs
            ? "El nombre solo puede contener letras y espacios."
            : "Name can only contain letters and spaces."
        }
        return ""

      case "email":
        if (!trimmedValue) {
          return isEs ? "El correo es obligatorio." : "Email is required."
        }
        if (!emailRegex.test(trimmedValue)) {
          return isEs
            ? "Ingresa un correo electrónico válido."
            : "Enter a valid email address."
        }
        return ""

      case "message":
        if (!trimmedValue) {
          return isEs ? "El mensaje es obligatorio." : "Message is required."
        }
        return ""

      default:
        return ""
    }
  }

  const validateForm = () => {
    const newErrors: FormErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    }

    setErrors(newErrors)

    return !newErrors.name && !newErrors.email && !newErrors.message
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    let newValue = value

    if (name === "name") {
      newValue = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, "")
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name as keyof FormData, newValue),
    }))

    if (sent) {
      setSent(false)
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name as keyof FormData, value),
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setSent(false)

    const isValid = validateForm()
    if (!isValid) return

    try {
      setIsSubmitting(true)

      // Aquí va tu lógica real de envío
      console.log("Formulario enviado:", formData)

      setSent(true)
      setFormData(initialFormData)
      setErrors(initialErrors)
    } catch (error) {
      console.error("Error al enviar el formulario:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mt-24 pb-16 pt-8 sm:mt-28 lg:mt-32">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-10 text-center"
        >
          <span className="rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
            {isEs ? "Contacto" : "Contact"}
          </span>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            {isEs ? "Hablemos" : "Let's talk"}
          </h2>

          <p className="mt-4 text-sm text-neutral-600 sm:text-base dark:text-neutral-300">
            {isEs
              ? "Si deseas ponerte en contacto conmigo, puedes dejarme un mensaje aquí."
              : "If you'd like to get in touch, you can leave me a message here."}
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-5 rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-sm sm:p-8"
          noValidate
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-neutral-800 dark:text-neutral-200"
            >
              {isEs ? "Nombre" : "Name"}
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={isEs ? "Tu nombre" : "Your name"}
              className={`w-full rounded-2xl border bg-transparent px-4 py-3 text-sm outline-none transition ${
                errors.name
                  ? "border-red-500 focus:border-red-500"
                  : "border-black/10 focus:border-neutral-400 dark:border-white/10 dark:focus:border-white/30"
              } text-neutral-900 placeholder:text-neutral-400 dark:text-white dark:placeholder:text-neutral-500`}
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-neutral-800 dark:text-neutral-200"
            >
              {isEs ? "Correo electrónico" : "Email"}
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={isEs ? "tucorreo@email.com" : "youremail@email.com"}
              className={`w-full rounded-2xl border bg-transparent px-4 py-3 text-sm outline-none transition ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-black/10 focus:border-neutral-400 dark:border-white/10 dark:focus:border-white/30"
              } text-neutral-900 placeholder:text-neutral-400 dark:text-white dark:placeholder:text-neutral-500`}
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-neutral-800 dark:text-neutral-200"
            >
              {isEs ? "Mensaje" : "Message"}
            </label>

            <textarea
              id="message"
              name="message"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={
                isEs ? "Escribe tu mensaje aquí..." : "Write your message here..."
              }
              className={`w-full resize-none rounded-2xl border bg-transparent px-4 py-3 text-sm outline-none transition ${
                errors.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-black/10 focus:border-neutral-400 dark:border-white/10 dark:focus:border-white/30"
              } text-neutral-900 placeholder:text-neutral-400 dark:text-white dark:placeholder:text-neutral-500`}
            />

            {errors.message && (
              <p className="mt-2 text-sm text-red-500">{errors.message}</p>
            )}
          </div>

          <div className="flex flex-col items-start gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-neutral-950"
            >
              {isSubmitting
                ? isEs
                  ? "Enviando..."
                  : "Sending..."
                : isEs
                ? "Enviar mensaje"
                : "Send message"}
            </button>

            {sent && (
              <p className="text-sm text-green-600 dark:text-green-400">
                {isEs
                  ? "Mensaje enviado correctamente."
                  : "Message sent successfully."}
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  )
}