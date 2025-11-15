import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Comenzar - 5 minutos ⏱️
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageFeatures() {
  const features = [
    {
      title: 'Fácil de usar',
      description: (
        <>
          Docusaurus fue diseñado desde cero para ser fácilmente instalado y
          usado para que tu sitio web esté funcionando rápidamente.
        </>
      ),
    },
    {
      title: 'Enfócate en lo importante',
      description: (
        <>
          Docusaurus te permite enfocarte en tus documentos, y nosotros nos encargamos
          del resto. Simplemente coloca tus documentos en el directorio <code>docs</code>.
        </>
      ),
    },
    {
      title: 'Potenciado por React',
      description: (
        <>
          Extiende o personaliza el diseño de tu sitio web reutilizando React.
          Docusaurus puede ser extendido mientras se reutiliza el mismo header y footer.
        </>
      ),
    },
  ];

  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {features.map((feature, idx) => (
            <div key={idx} className={clsx('col col--4')}>
              <div className="text--center padding-horiz--md">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Bienvenido a ${siteConfig.title}`}
      description="Documentación creada con Docusaurus">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
