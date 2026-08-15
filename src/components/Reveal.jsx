import { useReveal } from '../hooks/useReveal'

/**
 * Wraps a section (or any block) so it fades/slides into place the
 * first time it enters the viewport.
 */
function Reveal({ children, as: Tag = 'div', className = '', delay = 0, ...rest }) {
  const [ref, visible] = useReveal()
  const classes = ['reveal', visible ? 'is-visible' : '', className].filter(Boolean).join(' ')

  return (
    <Tag ref={ref} className={classes} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  )
}

export default Reveal
