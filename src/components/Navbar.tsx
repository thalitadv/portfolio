import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Stack", href: "#stack" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Thalita Oliveira — início">
        THALITA<span>.</span>
      </a>
      <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Navegação principal">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
        ))}
        <a className="nav-contact" href="#contato" onClick={() => setOpen(false)}>
          Contato <ArrowUpRight size={15} />
        </a>
      </nav>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}