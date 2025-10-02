import styles from "../styles/ProfileCard.module.css";

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <img
        src="https://picsum.photos/200"
        alt="Profile"
        className={styles.image}
      />
      <h2 className={styles.name}>Karlo Andrei Saren</h2>
      <p className={styles.age}>Age: 19</p>
      <p className={styles.desc}>
        A college student who loves the students of USEP.
      </p>
    </div>
  );
}
 