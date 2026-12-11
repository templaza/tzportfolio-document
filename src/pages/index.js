import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import SearchBar from '@theme/SearchBar';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/intro">
            Read the Docs - 5min ⏱️
          </Link>
        </div>
        <SearchBar />
        <p className="hero_popular">
          Popular topics:{' '}
          <Link to="/getting-started/quick-start">build your first portfolio</Link>,{' '}
          <Link to="/styles-and-layouts/layout-builder">layout builder</Link>,{' '}
          <Link to="/custom-fields/fields">custom fields</Link>,{' '}
          <Link to="/developer-guide/create-an-addon">create an add-on</Link>
        </p>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Documentation"
      description="Official documentation of TZ Portfolio, the advanced portfolio extension for Joomla 5 and Joomla 6.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
