import styles from "../styles/SkillsList.module.css";

export default function SkillsList() {
  const skills = ["C++", "Javascript", "Java"];

  return (
    <section className={styles.skills}>
      <h3>Skills</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>- {skill}</li>
        ))}
      </ul>
    </section>
  );
}
