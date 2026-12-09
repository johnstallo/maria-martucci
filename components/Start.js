import Link from 'next/link'

const layoutStyle = {
  marginTop: 10, paddingRight: 20
}

const linkStyle = {
  backgroundColor: '#feb236',
  padding: 8,
  color: 'black',
  fontFamily: "'Merriweather Sans', sans-serif",
}

const Start = (props) => (
    <div className="text-left" style={layoutStyle}>
        <br/>
        <Link href={props.buttonUrl} style={linkStyle}>
          {props.buttonText} &raquo;
        </Link>
    </div>
)

export default Start