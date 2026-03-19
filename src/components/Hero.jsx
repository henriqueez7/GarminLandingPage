import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import heroImg from "../assets/hero-watch.png";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.noise}></div>
      <div className={styles.blurOne}></div>
      <div className={styles.blurTwo}></div>

      <div className={styles.container}>
        <motion.div
          className={styles.content}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span className={styles.badge} variants={fadeUp}>
            Smartwatch premium
          </motion.span>

          <motion.h1 className={styles.title} variants={fadeUp}>
            Tecnologia inteligente para
            <span className={styles.highlight}> performance real</span>
          </motion.h1>

          <motion.p className={styles.text} variants={fadeUp}>
            Design esportivo, métricas avançadas e uma experiência moderna
            para quem quer evoluir todos os dias com precisão, autonomia
            e monitoramento inteligente.
          </motion.p>

          <motion.div className={styles.actions} variants={fadeUp}>
            <button className={styles.primary}>Explorar agora</button>
            <button className={styles.secondary}>Ver modelos</button>
          </motion.div>

          <motion.div className={styles.cards} variants={stagger}>
            <motion.div className={styles.card} variants={fadeUp}>
              <strong>+30h</strong>
              <span>Bateria</span>
            </motion.div>

            <motion.div className={styles.card} variants={fadeUp}>
              <strong>GPS</strong>
              <span>Precisão avançada</span>
            </motion.div>

            <motion.div className={styles.card} variants={fadeUp}>
              <strong>Saúde</strong>
              <span>Métricas em tempo real</span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.88, x: 40 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className={styles.visualGlow}></div>
          <div className={styles.orbit}></div>
          <div className={styles.orbitSmall}></div>
          <div className={styles.shadowBase}></div>

          <img
            src={heroImg}
            alt="Garmin smartwatch"
            className={styles.image}
          />

          <motion.div
            className={`${styles.floatCard} ${styles.floatTop}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <strong>Treino inteligente</strong>
            <span>Dados em tempo real</span>
          </motion.div>

          <motion.div
            className={`${styles.floatCard} ${styles.floatRight}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <strong>GPS avançado</strong>
            <span>Precisão em qualquer rota</span>
          </motion.div>

          <motion.div
            className={`${styles.floatCard} ${styles.floatBottom}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.55 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <strong>Pronto para saúde</strong>
            <span>Sono, batimentos e energia</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}