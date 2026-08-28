const variants = {
  primary:
    'bg-accent-gradient text-white shadow-glow hover:brightness-110 hover:-translate-y-0.5',
  outline:
    'border border-base-600 text-light-100 hover:border-accent-cyan/60 hover:text-accent-cyan hover:-translate-y-0.5',
  ghost:
    'text-light-100/80 hover:text-accent-cyan',
}

export default function Button({
  as = 'a',
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  children,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold font-body transition-all duration-200 ease-out'
  const classes = `${base} ${variants[variant]} ${className}`

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={16} aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon size={16} aria-hidden="true" />}
    </>
  )

  if (as === 'a') {
    return (
      <a href={href} onClick={onClick} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  )
}
