import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Getting Started',
    link: '/category/getting-started',
    description: (
      <>
        Requirements, installation and a step-by-step guide to building your first portfolio. Start here if you are new to TZ Portfolio.
      </>
    ),
  },
  {
    title: 'Administration',
    link: '/category/administration',
    description: (
      <>
        Manage articles, categories, featured articles and tags, set permissions with the ACL manager and configure global options.
      </>
    ),
  },
  {
    title: 'Custom Fields',
    link: '/category/custom-fields',
    description: (
      <>
        Add your own data to portfolio items with Field Groups and Fields — text, textarea, dropdown, radio, checkboxes and more.
      </>
    ),
  },
  {
    title: 'Menu Items',
    link: '/category/menu-items',
    description: (
      <>
        Every view TZ Portfolio offers for your front-end: Portfolio, Single Article, Categories, Date Articles, Search and more.
      </>
    ),
  },
  {
    title: 'Add-ons',
    link: '/category/add-ons',
    description: (
      <>
        Extend the portfolio with Add-ons: media types, content blocks, extra field types and user information — install only what you need.
      </>
    ),
  },
  {
    title: 'Styles & Layouts',
    link: '/category/styles-and-layouts',
    description: (
      <>
        Choose a Style for the look of your portfolio, then arrange each item with the drag &amp; drop Layout Builder, presets and assignments.
      </>
    ),
  },
  {
    title: 'Modules',
    link: '/category/modules',
    description: (
      <>
        Show portfolio items, categories, tags, archives and a filter form anywhere on your site with the bundled modules.
      </>
    ),
  },
  {
    title: 'Developer Guide',
    link: '/category/developer-guide',
    description: (
      <>
        Architecture, add-on events, building your own Add-ons and Styles, and overriding layouts without touching core files.
      </>
    ),
  },
  {
    title: 'Miscellaneous',
    link: '/category/miscellaneous',
    description: (
      <>
        SEF URLs, multilingual sites, troubleshooting, frequently asked questions and where to get help.
      </>
    ),
  },
];

function Feature({link, title, description}) {
  return (
    <div className={clsx('col col--4 margin-bottom--lg')}>
      <div className="card padding--lg feature-card">
        <div className="text--left">
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
        </div>
        <Link to={link} className="button button--secondary button--lg">Read the Docs</Link>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
