import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

export default function HomepageHero() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          Welcome to Enjin Docs
        </Heading>
        <p className="hero__subtitle">
          Start building with the world's first purpose-built blockchain for games and apps, with NFTs implemented at the protocol level.
        </p>
        <div className={styles.buttons}>
          <Link
            className={clsx(styles.button__wide, 'button button--primary button--lg')}
            to="/getting-started/introduction">
            Start Learning
          </Link>
        </div>
      </div>
    </header>
  );
}
