import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Braces, Check, Code2, Database, Layers3, Server, ShieldCheck, Wrench } from "lucide-react";
import { categories, stackItems } from "../data/stack";

const categoryIcons: Record<string, typeof Code2> = {
  "Front-end": Code2,
  "Back-end & Automação": Braces,
  "DevOps & Infraestrutura": Server,
  "Segurança": ShieldCheck,
  "Sistemas operacionais": Layers3,
  "Integração": Braces,
  "Banco de dados": Database,
  "Ferramentas": Wrench,
};

export default function Stack() {
  const [category, setCategory] = useState("Todas");
  const [selectedName, setSelectedName] = useState("Python");

  const visibleItems = useMemo(
    () => category === "Todas" ? stackItems : stackItems.filter((item) => item.category === category),
    [category],
  );
  const selected = visibleItems.find((item) => item.name === selectedName) ?? visibleItems[0];

  function changeCategory(value: string) {
    setCategory(value);
    const first = value === "Todas" ? stackItems[0] : stackItems.find((item) => item.category === value);
    if (first) setSelectedName(first.name);
  }

  return (
    <section className="stack-section section-shell" id="stack">
      <div className="section-heading">
        <p className="eyebrow">FERRAMENTAS & CONHECIMENTOS</p>
        <h2>Minha <span className="accent underline-accent">stack.</span></h2>
        <p className="section-intro">Tecnologias e ferramentas com as quais tenho experiência prática ou contato em projetos e estudos.</p>
      </div>

      <div className="category-filter" role="group" aria-label="Filtrar tecnologias por categoria">
        {categories.map((item) => (
          <button key={item} className={category === item ? "filter-chip active" : "filter-chip"} onClick={() => changeCategory(item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="stack-layout">
        <div className="stack-board">
          <div className="board-header"><span>TECH_TOOLKIT</span><span>{visibleItems.length.toString().padStart(2, "0")} ITEMS</span></div>
          <div className="tech-grid">
            {visibleItems.map((item, index) => {
              const Icon = categoryIcons[item.category] ?? Code2;
              const active = selected?.name === item.name;
              return (
                <motion.button
                  layout
                  key={item.name}
                  className={`tech-key ${active ? "selected" : ""}`}
                  onClick={() => setSelectedName(item.name)}
                  aria-pressed={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.025, 0.2) }}
                >
                  <span className="key-indicator">{active ? <Check size={10} /> : null}</span>
                  <Icon size={21} strokeWidth={1.7} />
                  <span>{item.name}</span>
                </motion.button>
              );
            })}
          </div>
          <p className="board-hint">SELECIONE UMA TECNOLOGIA PARA VER DETALHES <span>↗</span></p>
        </div>

        <div className="stack-detail-wrap">
          <div className="detail-window">
            <div className="detail-top">
              <div className="terminal-dots"><i /><i /><i /></div>
              <span className="demo-label">● INFO</span>
            </div>
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div className="detail-content" key={selected.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.2 }}>
                  <p className="code-muted">// tecnologia selecionada</p>
                  <span className="detail-category">{selected.category}</span>
                  <h3>{selected.name}<span className="accent">.</span></h3>
                  <div className="detail-rule" />
                  <p className="code-muted">// como utilizo</p>
                  <p className="detail-description">{selected.description}</p>
                  <span className={`experience-tag ${selected.level === "Experiência prática" ? "practical" : ""}`}>{selected.level}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="detail-footnote"><span className="status-dot" /> INFORMAÇÕES BASEADAS EM EXPERIÊNCIAS E ESTUDOS REAIS</div>
        </div>
      </div>
    </section>
  );
}