import styles from "./page.module.css";

const TEXT = "Adarsh is welcome";
const DEPTH = 14;

export default function Home() {
  return (
    <main className={styles.stage}>
      <div className={styles.spinner}>
        {Array.from({ length: DEPTH }, (_, i) => (
          <h1
            key={i}
            className={`${styles.layer} ${i === 0 ? styles.front : ""}`}
            style={{ "--i": i }}
            aria-hidden={i === 0 ? undefined : true}
          >
            {TEXT}
          </h1>
        ))}
      </div>
    </main>
  );
}
