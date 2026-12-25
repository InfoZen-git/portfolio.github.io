const styles = {
  primary: 'bg-slate-100 font-semibold text-void hover:bg-white',
  secondary: 'border border-white/15 font-medium text-slate-200 hover:border-white/35 hover:text-white',
}

/** Lien en forme de bouton. Un lien externe s'ouvre dans un nouvel onglet. */
export default function Button({ variant = 'primary', href, children, ...rest }) {
  const external = href.startsWith('http') && { target: '_blank', rel: 'noreferrer noopener' }
  return (
    <a
      href={href}
      {...external}
      {...rest}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm transition-colors duration-300 ${styles[variant]}`}
    >
      {children}
    </a>
  )
}
