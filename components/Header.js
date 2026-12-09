import React from 'react'
import Link from 'next/link'

const titleStyle = {
  fontFamily: "'La Belle Aurore', sans-serif",
  color: 'black',
  fontSize: 26,
}

export default class Header extends React.Component {

  render() {
    return (
      <div>
        <Link href={this.props.locale ? `/${this.props.locale}` : '/'} style={titleStyle}>
          Maria Martucci
        </Link>
        <style jsx>{`
          div {
            padding-left: 20px;
            padding-top: 10px;
            padding-bottom: 10px;
            background-color: #feb236;
          }
          @media (min-width: 768px) {
            div {
              padding-left: 60px;
            }
          }
        `}</style>
      </div>
    )
  }
}
