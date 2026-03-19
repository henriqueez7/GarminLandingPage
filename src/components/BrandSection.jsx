import { motion } from "framer-motion";
import styles from "./BrandSection.module.css";
import brandImg from "../assets/brand-watch-hand.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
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

export default function BrandSection() {
  return (
    <section className={styles.section}>
      <div className={styles.blurOne}></div>
      <div className={styles.blurTwo}></div>

      <div className={styles.container}>
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className={styles.imageWrap}>
            <div className={styles.imageGlow}></div>
            <img src={brandImg} alt="Garmin em uso" className={styles.image} />

            <motion.div
              className={`${styles.floatingStat} ${styles.statTop}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <strong>+38M</strong>
              <span>Anos de inovação</span>
            </motion.div>

            <motion.div
              className={`${styles.floatingStat} ${styles.statMiddle}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <strong>+150</strong>
              <span>Modalidades</span>
            </motion.div>

            <motion.div
              className={`${styles.floatingStat} ${styles.statBottom}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.6 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <strong>20M</strong>
              <span>Usuários ativos</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className={styles.content}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.span className={styles.badge} variants={fadeUp}>
            Sobre a marca
          </motion.span>

          <motion.h2 className={styles.title} variants={fadeUp}>
            Inovação feita para
            <br />
            quem <span className={styles.highlight}>não para</span>
          </motion.h2>

          <motion.p className={styles.text} variants={fadeUp}>
            Há mais de 30 anos, a Garmin transforma tecnologia em liberdade.
            Do esporte à aventura, do treino à saúde, seus relógios são
            projetados para acompanhar cada desafio com precisão, resistência
            e inteligência.
          </motion.p>

          <motion.div className={styles.signature} variants={fadeUp}>
            #BeatYesterday
          </motion.div>

          <motion.div className={styles.cards} variants={stagger}>
            <motion.div className={styles.card} variants={fadeUp}>
              <div className={styles.icon}>⌖</div>
              <div>
                <strong>GPS Multibanda</strong>
                <span>Precisão máxima em qualquer ambiente</span>
              </div>
            </motion.div>

            <motion.div className={styles.card} variants={fadeUp}>
              <div className={styles.icon}>⚡</div>
              <div>
                <strong>Bateria de longa duração</strong>
                <span>Feito para acompanhar seu ritmo</span>
              </div>
            </motion.div>

            <motion.div className={styles.card} variants={fadeUp}>
              <div className={styles.icon}>❤</div>
              <div>
                <strong>Monitoramento avançado</strong>
                <span>Saúde, sono, estresse e preparação física</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}