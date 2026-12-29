type SectionTitleProps = {
  title: string
  description?: string
  as?: "h1" | "h2"
}

export default function SectionTitle({ title, description, as: Heading = "h2" }: SectionTitleProps) {
  return (
    <div>
      <Heading
        className={
          Heading === "h1"
            ? "text-5xl font-semibold tracking-tight sm:text-6xl"
            : "text-3xl font-semibold tracking-tight sm:text-4xl"
        }
      >
        {title}
      </Heading>
      {description ? <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-soft">{description}</p> : null}
    </div>
  )
}
