export default function Card({ className = '', glass = false, children, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`rounded-2xl border border-base-600/70 ${
        glass ? 'bg-white/5 backdrop-blur-md' : 'bg-base-800/60'
      } shadow-lg shadow-black/20 transition-all duration-300 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
