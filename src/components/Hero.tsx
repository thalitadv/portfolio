import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero section-shell" id="inicio">
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }}>
          Desenvolvimento<span className="accent">.</span><br />
          Automação<span className="accent">.</span><br />
          <span className="outline-text">Infraestrutura.</span>
        </motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.6 }}>
          Experiência em desenvolvimento de aplicações, automação de processos e soluções de infraestrutura. Estudante de Engenharia de Software, interessada em construir sistemas eficientes e bem estruturados.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          <a className="button button-primary" href="#stack">Explorar minha stack <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href="#sobre">Sobre mim <ArrowDown size={16} /></a>
        </motion.div>
        <div className="hero-meta">
          <span>SOFTWARE · DEVOPS · INFRA</span>
        </div>
      </div>

      <motion.aside className="terminal-card" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.25 }}>
        <div className="terminal-top">
          <div className="terminal-dots"><i /><i /><i /></div>
          <span><Terminal size={13} /> about-thalita.ts</span>
          <span className="terminal-language">TS</span>
        </div>
        <div className="terminal-body">
          <p className="code-muted">// um pouco sobre mim</p>
          <p><span className="code-purple">const</span> <span className="code-white">developer</span> = {'{'}</p>
          <p className="code-indent"><span className="code-key">name</span>: <span className="code-green">"Thalita Oliveira"</span>,</p>
          <p className="code-indent"><span className="code-key">degree</span>: <span className="code-green">"Engenharia de Software"</span>,</p>
          <p className="code-indent"><span className="code-key">focus</span>: [</p>
          <p className="code-indent2"><span className="code-green">"Software Development"</span>,</p>
          <p className="code-indent2"><span className="code-green">"DevOps & Infrastructure"</span></p>
          <p className="code-indent">],</p>
          <p className="code-indent"><span className="code-key">mindset</span>: <span className="code-green">"Always learning"</span></p>
          <p>{'}'};</p>
          <div className="terminal-bottom"><Code2 size={14} /> <span>building & improving</span><span className="terminal-cursor" /></div>
        </div>
      </motion.aside>
      <a href="#sobre" className="scroll-cue" aria-label="Rolar para a seção Sobre"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  );
}