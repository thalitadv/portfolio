import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer" id="contato">
      <div className="footer-inner section-shell">
        <div>
          <a className="brand footer-brand" href="#inicio">THALITA<span>.</span></a>
          <p>Building solutions. Learning continuously.</p>
        </div>
        <div className="footer-right">
          <span className="eyebrow">ME ENCONTRE</span>
          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href="mailto:SEU-EMAIL@EXEMPLO.COM" aria-label="E-mail"><Mail /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} THALITA OLIVEIRA</span>
          <a href="#inicio">VOLTAR AO TOPO <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  );
}