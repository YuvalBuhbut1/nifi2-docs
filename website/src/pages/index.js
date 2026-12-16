import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const cards = [
  {emoji: '🐣', title: 'Your first flow', text: 'Build, run and inspect a three-step flow in 15 minutes, with a screenshot for every step.', to: '/building-flows/your-first-flow'},
  {emoji: '🛠️', title: 'Building flows', text: 'Processors, scheduling, queues, back pressure, process groups and Python processors, explained in depth.', to: '/building-flows/'},
    {emoji: '🧱', title: 'NiFi basics', text: 'Attributes, Expression Language, Parameter Contexts, Records, Provenance and more.', to: '/nifi-basics/attributes'},
  {emoji: '🔌', title: 'Documented flows', text: 'Ready recipes to read from and write to Kafka, S3, SQL, Mongo, IBM MQ, Elastic and friends.', to: '/flows/readers/'},
  {emoji: '🧠', title: 'Logics', text: 'Common patterns: routing, retries, rate limiting, merging, SQL over FlowFiles, scripting.', to: '/logics/'},
  {emoji: '🧰', title: 'Something is broken?', text: 'Backpressure, deadlocks, bulletins, TLS and SMB errors, and how to investigate them.', to: '/cheat-sheet/'},
];

export default function Home() {
  return (
    <Layout title="Home" description="Customer documentation for Apache NiFi 2 by team Sierra">
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <h1>Your data flows, now on NiFi 2 💧</h1>
            <p>Step-by-step guides, detailed explanations and ready recipes for building data flows, written by team Sierra for everyone running flows on our managed NiFi.</p>
            <div className={styles.buttons}>
              <Link className="button button--primary button--lg" to="/building-flows/your-first-flow">Build your first flow 🚀</Link>
              <Link className="button button--secondary button--lg" to="/start-here/welcome">Read the welcome 👋</Link>
            </div>
          </div>
          <img className={styles.shot} src={useBaseUrl('/img/hero-canvas.png')} alt="The NiFi 2 canvas with a demo flow" />
        </div>
      </header>
      <main className={styles.cards}>
        {cards.map((c) => (
          <Link key={c.title} to={c.to} className={styles.card}>
            <span className={styles.emoji}>{c.emoji}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </Link>
        ))}
      </main>
    </Layout>
  );
}
