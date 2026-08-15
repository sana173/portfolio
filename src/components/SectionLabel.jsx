function SectionLabel({ index, children }) {
  return (
    <p className="section-label">
      <span className="section-index">{index}</span>
      <span className="section-line" />
      <span>{children}</span>
    </p>
  )
}

export default SectionLabel
