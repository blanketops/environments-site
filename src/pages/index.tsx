import {useState, type ReactNode} from 'react';
import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';

import styles from './index.module.css';

interface StageNode {
  id: string;
  index: string;
  kind: string;
  group: string;
  owner: string;
  gate: string;
  yaml: string;
}

// ——— State Chain (7-stage governed progression) ———
const STATE_CHAIN: StageNode[] = [
  {
    id: 'gitrepository',
    index: '01',
    kind: 'GitRepository',
    group: 'sources.blanketops.dev/v1',
    owner: 'Flux Source Controller',
    gate: 'ArtifactRevisionVerified',
    yaml: `apiVersion: sources.blanketops.dev/v1
kind: GitRepository
metadata:
  name: payments-api
  namespace: prod
  labels:
    environments.blanketops.dev/name: prod
spec:
  url: https://github.com/acme/payments-api.git
  branch: main
status:
  phase: Ready
  revision: main@sha1:9f3c81e`,
  },
  {
    id: 'githubevent',
    index: '02',
    kind: 'GitHubEvent',
    group: 'events.blanketops.dev/v1',
    owner: 'Argo Events Gateway',
    gate: 'HMACSignatureValidated',
    yaml: `apiVersion: events.blanketops.dev/v1
kind: GitHubEvent
metadata:
  name: push-9f3c81e
  namespace: prod
  labels:
    environments.blanketops.dev/name: prod
spec:
  repositoryRef:
    name: payments-api
  eventType: push
  commitSHA: 9f3c81e4b20d7a1c
status:
  phase: Verified`,
  },
  {
    id: 'build',
    index: '03',
    kind: 'Build',
    group: 'environments.blanketops.dev/v1',
    owner: 'Shipwright + Tekton',
    gate: 'DigestImmutableAndSigned',
    yaml: `apiVersion: environments.blanketops.dev/v1
kind: Build
metadata:
  name: payments-api-9f3c81e
  namespace: prod
  labels:
    environments.blanketops.dev/name: prod
spec:
  sourceRef:
    name: payments-api
  strategy: buildpacks-v3
  outputImage: ghcr.io/acme/payments-api
status:
  phase: Succeeded
  imageDigest: sha256:4a91e8c7f02b...`,
  },
  {
    id: 'serviceunit',
    index: '04',
    kind: 'ServiceUnit',
    group: 'environments.blanketops.dev/v1',
    owner: 'Environments Resolver',
    gate: 'ContractBoundsSealed',
    yaml: `apiVersion: environments.blanketops.dev/v1
kind: ServiceUnit
metadata:
  name: payments-api
  namespace: prod
  labels:
    environments.blanketops.dev/name: prod
spec:
  buildRef:
    name: payments-api-9f3c81e
  port: 8080
  envFromSecret: payments-prod-secrets
status:
  phase: Sealed`,
  },
  {
    id: 'deploy',
    index: '05',
    kind: 'Deploy',
    group: 'environments.blanketops.dev/v1',
    owner: 'Knative Serving',
    gate: 'RevisionTrafficReady',
    yaml: `apiVersion: environments.blanketops.dev/v1
kind: Deploy
metadata:
  name: payments-api
  namespace: prod
  labels:
    environments.blanketops.dev/name: prod
spec:
  serviceUnitRef:
    name: payments-api
  minScale: 1
  maxScale: 20
status:
  phase: Ready
  ksvcName: payments-api`,
  },
  {
    id: 'route',
    index: '06',
    kind: 'Route',
    group: 'networks.blanketops.dev/v1',
    owner: 'Kourier Ingress',
    gate: 'UpstreamTargetBound',
    yaml: `apiVersion: networks.blanketops.dev/v1
kind: Route
metadata:
  name: payments-api
  namespace: prod
  labels:
    environments.blanketops.dev/name: prod
spec:
  deployRef:
    name: payments-api
  pathPrefix: /v1/payments
status:
  phase: Bound`,
  },
  {
    id: 'domain',
    index: '07',
    kind: 'Domain',
    group: 'networks.blanketops.dev/v1',
    owner: 'cert-manager + Knative',
    gate: 'TLSCertificateIssued',
    yaml: `apiVersion: networks.blanketops.dev/v1
kind: Domain
metadata:
  name: api-prod-acme
  namespace: prod
  labels:
    environments.blanketops.dev/name: prod
spec:
  host: api.acme.dev
  routeRef:
    name: payments-api
  tls:
    issuerRef: letsencrypt-prod
status:
  phase: Active`,
  },
];

// ——— Invariants (system axioms) ———
const INVARIANTS = [
  {
    code: 'INV-01 // DETERMINISTIC STATE',
    title: 'Delivery Is Deterministic State',
    body: 'Software delivery modeled as governed state progression. Every stage is a structured Kubernetes Custom Resource; every transition is explicit, observable, and structurally enforced.',
  },
  {
    code: 'INV-02 // ENTROPY REDUCTION',
    title: 'Entropy Reduction by Design',
    body: 'Each CRD transition constrains system possibility space. From GitHubEvent to ServiceUnit, implicit state disappears and release velocity scales without structural decay.',
  },
  {
    code: 'INV-03 // GOVERNED RECONCILIATION',
    title: 'Governed Reconciliation',
    body: 'Stage contracts are enforced on every reconciliation loop. Any transition violating schema or dependency invariants fails visibly—state stays deliberate, never coerced.',
  },
];

// ——— Substrate layers ———
const SUBSTRATE = [
  { layer: 'GITOPS', tool: 'Flux' },
  { layer: 'EVENTS', tool: 'Argo Events' },
  { layer: 'BUILDS', tool: 'Shipwright + Tekton' },
  { layer: 'INFRA', tool: 'Crossplane' },
  { layer: 'SECRETS', tool: 'External Secrets' },
  { layer: 'SERVING', tool: 'Knative Serving' },
  { layer: 'INGRESS', tool: 'Kourier' },
  { layer: 'TLS', tool: 'cert-manager' },
  { layer: 'PACKAGE', tool: 'Carvel Kapp' },
];

// ——— Bootstrap script ———
const BOOTSTRAP_SCRIPT = `# 1. Bootstrap local Kind cluster
bops-env cluster up dev

# 2. Install CRDs, RBAC & controller-manager
bops-env install

# 3. Provision underlying CNCF delivery stack
bops-env dependencies install

# 4. Apply root Environment & observe convergence
kubectl apply -f examples/quickstart/
kubectl get environments -w`;

export default function Home(): React.ReactNode {
  const [activeIndex, setActiveIdx] = useState(0);
  const activeStage = STATE_CHAIN[activeIndex];

  return (
    <Layout
      title="Deterministic Software Delivery for Kubernetes"
      description="Declare the environment. Let it own itself. Governed state progression from Git push to TLS-terminated workload."
    >
      <div className={styles.pageShell}>
        {/* ================= HERO ================= */}
        <header className={`hero ${styles.heroFrame}`}>
          <div className={styles.gridOverlay} aria-hidden="true" />
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.telemetryStrip}>
              <span className={styles.statusDot} />
              <span className={styles.monoTag}>CONTRACT: v1.0.0 STABLE</span>
              <span className={styles.dividerPipe}>|</span>
              <span className={styles.monoTag}>ROOT CR: environments.blanketops.dev/v1</span>
              <span className={styles.dividerPipe}>|</span>
              <span className={styles.monoTag}>MODE: ZERO-PIPELINE RECONCILIATION</span>
            </div>

            <Heading as="h1" className={styles.heroTitle}>
              BlanketOps <span className={styles.crimsonAccent}>Environments</span>
            </Heading>

            <p className={styles.heroSubtitle}>
              Deterministic Software Delivery for Kubernetes. Declare the environment—let every
              primitive reconcile its own concern from commit to TLS edge.
            </p>

            {/* Interactive 7-Stage Cyan Signal Bus */}
            <div className={styles.busPanel} role="region" aria-label="CRD State Progression Bus">
              <div className={styles.busHeader}>
                <span className={styles.busLabel}>GOVERNED STATE PROGRESSION BUS</span>
                <span className={styles.busHint}>[SELECT NODE TO INSPECT CONTRACT]</span>
              </div>
              <div className={styles.busTrack}>
                {STATE_CHAIN.map((node, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <React.Fragment key={node.id}>
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`${styles.busNode} ${isActive ? styles.busNodeActive : ''}`}
                      >
                        <span className={styles.nodeIndex}>{node.index}</span>
                        <span className={styles.nodeKind}>{node.kind}</span>
                      </button>
                      {idx < STATE_CHAIN.length - 1 && (
                        <span className={styles.busArrow} aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            <div className={styles.ctaGroup}>
              <Link
                className="button button--primary button--lg"
                href="https://blanketops.dev/docs/getting%20started/introduction/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started
              </Link>
              <Link
                className={`button button--lg ${styles.ghostButton}`} href="https://blanketops.dev/docs/model"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the Model
              </Link>
              <Link
                className={`button button--lg ${styles.ghostButton}`}
                href="https://github.com/blanketops/environments"
              >
                GitHub ↗
              </Link>
            </div>
          </div>
        </header>

        <main className={styles.mainContent}>
          {/* ================= INVARIANTS ================= */}
          <section className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionKicker}>01 // SYSTEM AXIOMS</span>
              <Heading as="h2" className={styles.sectionTitle}>
                Bounded Possibility Space
              </Heading>
            </div>

            <div className={styles.invariantGrid}>
              {INVARIANTS.map((item) => (
                <article key={item.code} className={styles.invariantCard}>
                  <div className={styles.cardTopBar}>
                    <span className={styles.cardCode}>{item.code}</span>
                    <span className={styles.cardCorner}>■</span>
                  </div>
                  <Heading as="h3" className={styles.cardTitle}>
                    {item.title}
                  </Heading>
                  <p className={styles.cardBody}>{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="section-divider" />

          {/* ================= STATE MACHINE INSPECTOR ================= */}
          <section className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionKicker}>02 // LIVE CONTRACT TELEMETRY</span>
              <Heading as="h2" className={styles.sectionTitle}>
                One Concern Per Resource
              </Heading>
            </div>

            <div className={styles.inspectorFrame}>
              <div className={styles.inspectorSidebar}>
                {STATE_CHAIN.map((node, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`${styles.sidebarItem} ${
                        isActive ? styles.sidebarItemActive : ''
                      }`}
                    >
                      <span className={styles.sidebarIdx}>{node.index}</span>
                      <div className={styles.sidebarMeta}>
                        <span className={styles.sidebarKind}>kind: {node.kind}</span>
                        <span className={styles.sidebarGroup}>{node.group}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className={styles.inspectorPane}>
                <div className={styles.inspectorTelemetry}>
                  <div className={styles.telemetryCell}>
                    <span className={styles.cellLabel}>API VERSION</span>
                    <span className={styles.cellValueCyan}>{activeStage.group}</span>
                  </div>
                  <div className={styles.telemetryCell}>
                    <span className={styles.cellLabel}>DELEGATED PROVIDER</span>
                    <span className={styles.cellValue}>{activeStage.owner}</span>
                  </div>
                  <div className={styles.telemetryCell}>
                    <span className={styles.cellLabel}>TRANSITION GATE</span>
                    <span className={styles.cellValueCrimson}>{activeStage.gate}</span>
                  </div>
                </div>

                <div className={styles.codeWrapper}>
                  <CodeBlock language="yaml" title={`${activeStage.kind.toLowerCase()}.yaml`}>
                    {activeStage.yaml}
                  </CodeBlock>
                </div>
              </div>
            </div>
          </section>

          <div className="section-divider" />

          {/* ================= CLI BOOTSTRAP & SUBSTRATE ================= */}
          <section className="container">
            <div className={styles.splitSection}>
              <div className={styles.splitCol}>
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionKicker}>03 // OPERATOR BOOTSTRAP</span>
                  <Heading as="h2" className={styles.sectionTitle}>
                    Deterministic Convergence via bops-env
                  </Heading>
                </div>
                <p className={styles.bodyCopy}>
                  <code>Environment</code> is the inert root of the delivery chain. It remains{' '}
                  <span className={styles.inlineWarn}>Pending</span> until every declared child CR
                  satisfies its readiness condition, surfacing missing secrets or schema drift
                  directly in <code>.status.conditions</code>.
                </p>

                <div className={styles.substrateGrid}>
                  {SUBSTRATE.map((item) => (
                    <div key={item.layer} className={styles.substrateCell}>
                      <span className={styles.substrateLayer}>{item.layer}</span>
                      <span className={styles.substrateTool}>{item.tool}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.splitCol}>
                <CodeBlock language="bash" title="terminal // bops-env bootstrap">
                  {BOOTSTRAP_SCRIPT}
                </CodeBlock>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}