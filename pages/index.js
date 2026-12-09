import Head from 'next/head'
import SearchMetadata from '../components/SearchMetadata'
import Hero from '../components/Hero'
import Layout from '../components/MyLayout'
import ContentLayout from '../components/ContentLayout'
import ChapterPreview from '../components/ChapterPreview'
import EndSpace from '../components/EndSpace'
import Start from '../components/Start'
import Page from '../components/Page'

const Index = () => (
  <Page>
    <Head>
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.3/css/bootstrap.min.css" integrity="sha384-MCw98/SFnGE8fJT3GXwEOngsV7Zt27NXFoaoApmYm81iuXoPkFOJwJ8ERdknLPMO" crossOrigin="anonymous"></link>
      <link href="https://fonts.googleapis.com/css?family=Merriweather|Merriweather+Sans|La+Belle+Aurore" rel="stylesheet"></link>

    </Head>
    <SearchMetadata
      title="Maria Martucci | A Christian Memoir from Southern Italy"
      description="Maria Annunziata Stallo tells the story of her mother, Maria Martucci, and her family’s Christian faith in Mottola and Massafra, in southern Italy."
    />


    <Hero subtitle="A story of love and trust in God" author="by Maria Annunziata Stallo" />

    <Layout>
      <ContentLayout>
        <p>Maria Annunziata Stallo tells the story of her mother, Maria Martucci, and her family’s Christian faith in Mottola and Massafra, in southern Italy.</p>
        <p><a href="/1">Read the introduction</a> · <a href="/6">The early evangelical church in Massafra</a></p>
        <ChapterPreview title="1. Introduction" chapterRef="1" />
        <ChapterPreview title="2. My Mother’s Conversion" chapterRef="2" />
        <ChapterPreview title="3. A Hard Trial" chapterRef="3" />
        <ChapterPreview title="4. The Hen" chapterRef="4" />
        <ChapterPreview title="5. Gino’s Healing" chapterRef="5" />
        <ChapterPreview title="6. The Church in Massafra" chapterRef="6" />
        <ChapterPreview title="7. Dad’s Illness" chapterRef="7" />
        <ChapterPreview title="8. The Tobacco" chapterRef="8" />
        <ChapterPreview title="9. Tuberculosis" chapterRef="9" />
        <ChapterPreview title="10. Nephritis" chapterRef="10" />
        <ChapterPreview title="11. The Hand Injury" chapterRef="11" />
        <ChapterPreview title="12. The Ulcer" chapterRef="12" />
        <ChapterPreview title="13. A Neighbour’s Conversion" chapterRef="13" />
        <ChapterPreview title="14. Conclusion" chapterRef="14" />
        <ChapterPreview title="15. Author’s Note" chapterRef="15" />
      </ContentLayout>
      <Start buttonUrl="/1" buttonText="Start reading" /> <br />
      {/* <EndSpace /> */}
    </Layout>
    <style jsx>{`
    `}</style>
  </Page>
)

export default Index
