const BibleQuote = (props) => (
  <span>
    {props.children}
    <style jsx>{`
      span {
        color: #000;
        font-style: italic;
      }
    `}</style>
  </span>
)

export default BibleQuote