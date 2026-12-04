import Link from "next/link";
import styles from "../src/page-styles/NotFound.module.css";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className={styles.container}>
      <span className={styles.code}>404</span>
      <h1 className={styles.heading}>Page not found</h1>
      <p className={styles.text}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className={styles.link}>
        Back to the homepage
      </Link>
    </main>
  );
}
