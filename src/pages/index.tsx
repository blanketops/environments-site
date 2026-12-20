import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';

type Feature = {
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    title: 'Deterministic Delivery',
    description:
      'From Git push to a running, routed, TLS-terminated workload — modelled as a chain of reconciled Custom Resources, not a pipeline script.',
  },
  {
    title: 'Kubernetes-Native',
    description:
      'Environments, deployments, sources, networks and events are CRDs reconciled by a controller. The cluster is the state machine.',
  },
  {
    title: 'One CLI to Bootstrap',
    description:
      'bops-env bootstraps the whole stack directly against the Kubernetes API — no Helm charts to hand-tune, no cluster-specific YAML to assemble.',
  },
];

function Hero() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container text--center">
        <img
          className={styles.heroLogo}
          src={useBaseUrl('/img/logo.png')}
          alt="BlanketOps logo"
        />
        <Heading as="h1" className="hero__title">
          BlanketOps Environments
        </Heading>
        <p className="hero__subtitle" style={{maxWidth: '800px', margin: '1rem auto'}}>
          Deterministic Software Delivery for Kubernetes
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            href="https://blanketops.dev/docs/">
            Read the Docs
          </Link>
          <Link
            className="button button--secondary button--lg"
            href="https://github.com/blanketops/environments">
            GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

function FeatureCard({title, description}: Feature) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.featureCard}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="BlanketOps Environments"
      description="Deterministic software delivery for Kubernetes — environments as reconciled state, not pipeline scripts.">
      <Hero />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              {features.map((f) => (
                <FeatureCard key={f.title} {...f} />
              ))}
            </div>
            <div className="section-divider" />
            <div className="text--center" style={{marginBottom: '3rem'}}>
              <Heading as="h2">
                New here? <span className="signal-text">Start with the docs.</span>
              </Heading>
              <Link
                className="button button--primary button--lg"
                href="https://blanketops.dev/docs/Getting%20Started/quickstart/">
                Quickstart
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
