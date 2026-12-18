export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        )}
        <h1 className="mt-2 text-balance font-serif text-4xl font-semibold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  )
}
