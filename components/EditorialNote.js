const EditorialNote = ({ label, children }) => (
  <aside className="editorial-note" aria-label={label}>
    <strong>{label}</strong>
    {children}
    <style jsx>{`
      .editorial-note {
        border-left: 3px solid currentColor;
        margin: 1.5em 0;
        padding-left: 1em;
      }
      .editorial-note > :global(p) {
        margin: 0.5em 0 0;
      }
    `}</style>
  </aside>
)

export default EditorialNote
