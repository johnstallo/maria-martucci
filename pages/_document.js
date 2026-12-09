import React from 'react'
import Document, { Html, Head, Main, NextScript } from 'next/document'

import { getPageEdition } from '../lib/site'
import { GA_TRACKING_ID } from '../lib/gtag'

export default class extends Document {
  static async getInitialProps(context) {
    const initialProps = await Document.getInitialProps(context)
    const { edition } = getPageEdition(context.pathname)
    return { ...initialProps, language: edition.language }
  }

  render() {
    return (
      <Html lang={this.props.language}>
        <Head>
          {/* Global Site Tag (gtag.js) - Google Analytics */}
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}');
          `}}
          />
          <link rel="icon" type="image/x-icon" href="/static/favicon.ico" />
          <link rel="apple-touch-icon" sizes="180x180" href="/static/apple-touch-icon.png" />
          <link rel="icon" type="image/png" sizes="32x32" href="/static/favicon-32x32.png" />
          <link rel="icon" type="image/png" sizes="16x16" href="/static/favicon-16x16.png" />
          <link rel="manifest" href="/static/site.webmanifest" />
          <link rel="mask-icon" href="/static/safari-pinned-tab.svg" color="#5bbad5" />
          <meta name="msapplication-TileColor" content="#2d89ef"></meta>
          <meta name="theme-color" content="#ffffff"></meta>

          

        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
