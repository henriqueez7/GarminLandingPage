import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Quiz.module.css";

import runImg from "../assets/run.png";
import adventureImg from "../assets/adventure.png";
import gymImg from "../assets/gym.png";
import healthImg from "../assets/health.png";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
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

const options = [
  {
    label: "Corrida",
    image: runImg,
    description:
      "Métricas avançadas para pace, distância, frequência cardíaca e evolução de treino.",
    accent: "#ff7a00",
  },
  {
    label: "Aventura",
    image: adventureImg,
    description:
      "Perfeito para trilhas, navegação e exploração com mapas e GPS de alta precisão.",
    accent: "#3b82f6",
  },
  {
    label: "Treino",
    image: gymImg,
    description:
      "Ideal para academia, alta intensidade e acompanhamento de performance em tempo real.",
    accent: "#ef4444",
  },
  {
    label: "Saúde",
    image: healthImg,
    description:
      "Monitoramento inteligente de sono, energia, batimentos e bem-estar diário.",
    accent: "#22c55e",
  },
];

export default function Quiz() {
  const [selected, setSelected] = useState(options[0]);

  return (
    <section className={styles.quiz}>
      <motion.div
        className={styles.header}
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.span className={styles.kicker} variants={fadeUp}>
          Experiência personalizada
        </motion.span>

        <motion.h2 className={styles.title} variants={fadeUp}>
          Descubra o Garmin ideal para o seu estilo
        </motion.h2>

        <motion.p className={styles.subtitle} variants={fadeUp}>
          Escolha como você usa seu relógio e veja a recomendação ganhar vida em tempo real.
        </motion.p>
      </motion.div>

      <div className={styles.wrapper}>
        <motion.div
          className={styles.options}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {options.map((opt) => (
            <motion.button
              key={opt.label}
              onClick={() => setSelected(opt)}
              className={`${styles.optionButton} ${
                selected.label === opt.label ? styles.active : ""
              }`}
              variants={fadeUp}
            >
              <span className={styles.optionName}>{opt.label}</span>
              <span className={styles.optionText}>Ver recomendação</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className={styles.preview}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.label}
              className={styles.previewCard}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35 }}
            >
              <div
                className={styles.glow}
                style={{ background: `${selected.accent}22` }}
              ></div>

              <div className={styles.imageArea}>
                <img
                  src={selected.image}
                  alt={selected.label}
                  className={styles.resultImage}
                />
              </div>

              <div className={styles.info}>
                <span
                  className={styles.tag}
                  style={{
                    color: selected.accent,
                    background: `${selected.accent}14`,
                  }}
                >
                  {selected.label}
                </span>

                <h3 className={styles.resultTitle}>{selected.label}</h3>
                <p className={styles.resultText}>{selected.description}</p>

                <div className={styles.metrics}>
                  <div className={styles.metricCard}>
                    <strong>GPS</strong>
                    <span>Alta precisão</span>
                  </div>
                  <div className={styles.metricCard}>
                    <strong>Saúde</strong>
                    <span>Monitoramento</span>
                  </div>
                  <div className={styles.metricCard}>
                    <strong>Bateria</strong>
                    <span>Longa duração</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}