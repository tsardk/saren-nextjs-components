import styles from "../styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Profile</h1>
      <p className={styles.subtitle}>Karlo Andrei Saren</p>
    </header>
  );
}
