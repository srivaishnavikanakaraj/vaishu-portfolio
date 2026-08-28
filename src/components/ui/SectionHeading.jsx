export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col ${alignment} mb-12 reveal`}>
      {eyebrow && <span className="section-eyebrow mb-3">{eyebrow}</span>}
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">{title}</h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-light-100/60 text-base leading-relaxed">{subtitle}</p>
      )}
      <span className="mt-5 h-[3px] w-14 rounded-full bg-accent-gradient" />
    </div>
  )
}
