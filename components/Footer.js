import Link from 'next/link'

const layoutStyle = {
  marginTop: 30, paddingRight: 20
}

const linkStyle = {
  backgroundColor: '#feb236',
  padding: 10,
  color: 'black',
  fontFamily: "'Merriweather Sans', sans-serif",
}

const Footer = (props) => (
    <div className="text-right" style={layoutStyle}>
        <br/>
        <Link href={props.next} style={linkStyle}>
          {props.nextTitle} &raquo;
        </Link>
    </div>
)

export default Footer