import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';

import styles from './index.module.css';

const STATE_CHAIN = [
  'GitRepository',
  'GitHubEvent',
  'Build',
  'ServiceUnit',
  'Deploy',
  'Route',
  'Domain',
];

const FEATURES = [
  {
    title: 'Deterministic State',
    body: 'Software delivery modeled as governed state progression. Every stage is a structured Kubernetes Custom Resource; every transition is explicit, observable, and structurally enforced.',
  },
  {
    title: 'One Concern Per Resource',
    body: 'Sources, events, builds, contracts, serving, routing, and TLS each own a single CRD. Implicit state disappears, and release velocity scales without structural decay.',
  },
  {
    title: 'Governed Reconciliation',
    body: 'Stage contracts are enforced on every reconciliation loop. Any transition that violates schema or dependency invariants fails visibly — state stays deliberate, never coerced.',
  },
];

const SUBSTRATE = [
  'Flux',
  'Argo Events',
  'Shipwright + Tekton',
  'Crossplane',
  'External Secrets',
  'Knative Serving',
  'Kourier',
  'cert-manager',
  'Carvel Kapp',
];

const BOOTSTRAP_SCRIPT = `# 1. Bootstrap local Kind cluster
bops-env cluster up dev

# 2. Install CRDs, RBAC & controller-manager
bops-env install

# 3. Provision underlying CNCF delivery stack
bops-env dependencies install

# 4. Apply root Environment & observe convergence
kubectl apply -f examples/quickstart/
kubectl get environments -w`;

export default function Home() {
  return (
    <Layout
      title="Deterministic Software Delivery for Kubernetes"
      description="Declare the environment. Let it own itself. Governed state progression from Git push to TLS-terminated workload on Kubernetes.">
      <header className="hero">
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            <span className={styles.signalDot} aria-hidden="true" />
            KUBERNETES-NATIVE DELIVERY PLATFORM
          </p>
          <Heading as="h1" className={styles.heroTitle}>
            BlanketOps <span className={styles.heroAccent}>Environments</span>
          </Heading>
          <p className={styles.heroSubtitle}>
            Deterministic software delivery for Kubernetes. Declare the environment — every
            primitive reconciles its own concern, from Git push to TLS edge. No pipeline
            scripts. No drift.
          </p>
          <div className={styles.ctaRow}>
            <a
              className="button button--primary button--lg"
              href="https://blanketops.dev/docs/Getting%20Started/quickstart"
              target="_blank"
              rel="noopener noreferrer">
              Get Started
            </a>
            <a
              className="button button--lg"
              href="https://blanketops.dev/docs/Model/state-machine"
              target="_blank"
              rel="noopener noreferrer">
              Read the Model
            </a>
            <a
              className="button button--lg"
              href="https://github.com/blanketops/environments"
              target="_blank"
              rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ============ STATE CHAIN ============ */}
        <section className={styles.section}>
          <div className="container">
            <p className={styles.sectionKicker}>GOVERNED STATE PROGRESSION</p>
            <Heading as="h2" className={styles.sectionTitle}>
              Seven resources. One delivery chain.
            </Heading>
            <p className={styles.sectionBody}>
              Every stage of delivery is a Kubernetes Custom Resource with an explicit
              contract. Transitions are gated, observable, and reconciled — never scripted.
            </p>
            <div
              className={styles.chain}
              role="img"
              aria-label="Delivery chain: GitRepository to GitHubEvent to Build to ServiceUnit to Deploy to Route to Domain">
              {STATE_CHAIN.map((kind, index) => (
                <span className={styles.chainStep} key={kind}>
                  <span className={styles.chainNode}>{kind}</span>
                  {index < STATE_CHAIN.length - 1 && (
                    <span className={styles.chainArrow} aria-hidden="true">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ============ FEATURES ============ */}
        <section className={styles.section}>
          <div className="container">
            <p className={styles.sectionKicker}>WHY ENVIRONMENTS</p>
            <Heading as="h2" className={styles.sectionTitle}>
              Delivery you can reason about
            </Heading>
            <div className={styles.featureGrid}>
              {FEATURES.map((feature) => (
                <article className={styles.featureCard} key={feature.title}>
                  <Heading as="h3" className={styles.featureTitle}>
                    {feature.title}
                  </Heading>
                  <p className={styles.featureBody}>{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ============ SUBSTRATE ============ */}
        <section className={styles.section}>
          <div className="container">
            <p className={styles.sectionKicker}>THE SUBSTRATE</p>
            <Heading as="h2" className={styles.sectionTitle}>
              Built on the CNCF delivery stack
            </Heading>
            <div className={styles.substrateRow}>
              {SUBSTRATE.map((tool) => (
                <span className={styles.substrateChip} key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ============ BOOTSTRAP ============ */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.bootstrapGrid}>
              <div>
                <p className={styles.sectionKicker}>OPERATOR BOOTSTRAP</p>
                <Heading as="h2" className={styles.sectionTitle}>
                  Converge in four commands
                </Heading>
                <p className={styles.sectionBody}>
                  <code>Environment</code> is the inert root of the delivery chain. It stays{' '}
                  <span className={styles.pendingTag}>Pending</span> until every declared
                  child resource satisfies its readiness condition — missing secrets and
                  schema drift surface directly in <code>.status.conditions</code>.
                </p>
              </div>
              <div className={styles.codeCol}>
                <CodeBlock language="bash" title="terminal — bops-env">
                  {BOOTSTRAP_SCRIPT}
                </CodeBlock>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CLOSING CTA ============ */}
        <section className={styles.closing}>
          <div className="container">
            <Heading as="h2" className={styles.closingTitle}>
              Declare the environment.{' '}
              <span className={styles.heroAccent}>Let it own itself.</span>
            </Heading>
            <a
              className="button button--primary button--lg"
              href="https://blanketops.dev/docs/Getting%20Started/quickstart"
              target="_blank"
              rel="noopener noreferrer">
              Get Started
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}