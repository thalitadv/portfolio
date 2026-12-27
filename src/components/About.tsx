import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section className="about-section section-shell" id="sobre">
      <div className="section-heading">
        <p className="eyebrow"> QUEM SOU</p>
        <h2>Sobre <span className="accent underline-accent">mim.</span></h2>
      </div>
      <div className="about-grid">
        <motion.div className="about-visual" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="portrait-placeholder">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait-initials">TO<span>.</span></div>
            <span className="portrait-caption"></span>
          </div>
          <div className="visual-index">THALITA OLIVEIRA <span>— 2026</span></div>
        </motion.div>
        <motion.div className="about-content" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p>Minha trajetória na tecnologia começou pelo desenvolvimento de software, com contato com diferentes linguagens de programação e tecnologias voltadas à criação de aplicações. Ao longo dos meus estudos e projetos, desenvolvi conhecimentos em programação e desenvolvimento web, trabalhando com diferentes ferramentas e tecnologias.</p>
          <p>Profissionalmente, ampliei minha atuação para além do desenvolvimento, passando a trabalhar também com DevOps e infraestrutura. Atualmente, utilizo tecnologias como Python, React e TypeScript no desenvolvimento de aplicações e integração com APIs REST, além de Docker, Kubernetes, Helm e Linux em atividades relacionadas à infraestrutura, automação e configuração de ambientes.</p>
          <a className="text-link" href="#stack">Conheça minhas tecnologias <ArrowUpRight size={16} /></a>
        </motion.div>
      </div>
    </section>
  );
}