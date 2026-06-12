export function SectionHeading({
  label,
  title,
}: {
  label: string
  title: string
}) {
  return (
    <div className="mb-12">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-primary" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {label}
        </span>
      </div>
      <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
    </div>
  )
}
