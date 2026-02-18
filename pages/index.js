import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Exclusive Pens</title>
        <meta name="description" content="High-quality pens for every writing need." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Welcome to Exclusive Pens</h1>
        <p className={styles.description}>
          Discover the finest pens crafted for elegance and precision.
        </p>

        <div className={styles.grid}>
          <a href="#buy" className={styles.card}>
            <h2>Buy Now &rarr;</h2>
            <p>Choose from our premium selection of pens.</p>
          </a>

          <a href="#about" className={styles.card}>
            <h2>About Us &rarr;</h2>
            <p>Learn about our craftsmanship and dedication.</p>
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>© 2023 Exclusive Pens. All rights reserved.</p>
      </footer>
    </div>
  );
}