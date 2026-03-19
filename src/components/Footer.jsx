import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Landing page para portfólio, criada por{" "}
        <a
          href="https://www.linkedin.com/in/henriqueez7?originalSubdomain=br"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Henrique
        </a>
      </p>
    </footer>
  );
}