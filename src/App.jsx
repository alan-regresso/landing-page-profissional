import React from "react";
import { ArrowUpRight, Github, Mail, MapPin, Code2, Monitor, Database, Headphones, ExternalLink, Menu, GraduationCap, BriefcaseBusiness, Terminal, Linkedin } from "lucide-react";
import { dados } from "./dados";

const icones = { code: Code2, monitor: Monitor, database: Database, headphones: Headphones };

function Cabecalho() {
  return <header className="header"><a className="logo" href="#inicio"><span className="logo-mark">A</span> alan<span className="logo-dot">.</span></a><nav>{[["Sobre","sobre"],["Serviços","servicos"],["Habilidades","habilidades"],["Projetos","projetos"],["Trajetória","trajetoria"],["Contato","contato"]].map(([n,id])=><a key={id} href={`#${id}`}>{n}</a>)}</nav><a className="header-cta" href="#contato">Vamos conversar <ArrowUpRight size={15}/></a></header>;
}
function Inicio() {
  return <section className="hero section" id="inicio"><div className="hero-copy"><div className="availability"><span/> Disponível para oportunidades de estágio</div><p className="eyebrow">OLÁ, EU SOU</p><h1>{dados.nome.split(" ").slice(0,2).join(" ")}<br/><span>Sou da área de tecnologia.</span></h1><p className="hero-text">{dados.frase}</p><div className="hero-actions"><a className="button primary" href="#projetos">Ver meus projetos <ArrowUpRight size={17}/></a><a className="button secondary" href="#contato">Entrar em contato</a></div><div className="hero-meta"><span><MapPin size={15}/>{dados.local}</span><span><GraduationCap size={16}/> IFRN · Informática</span></div></div><div className="hero-visual"><div className="photo-ring"><img src="/foto-perfil.jpg" onError={e=>{e.currentTarget.src="/avatar-placeholder.svg"}} alt="Foto de perfil de Alan Vitor"/></div><div className="floating-card"><span className="code-icon"><Code2 size={18}/></span><div><strong>Desenvolvimento web</strong><small>Aprendendo e construindo</small></div></div><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/></div></section>;
}
function Sobre() {
  return <section className="section" id="sobre"><div className="section-heading"><p className="eyebrow">UM POUCO SOBRE MIM</p><h2>Conheça minha <span>trajetória.</span></h2></div><div className="about-grid"><div className="about-symbol"><Terminal size={42}/><span>Estudante<br/>de tecnologia</span></div><div className="about-content"><p>{dados.resumo}</p><div className="about-facts"><div><small>FORMAÇÃO</small><strong>Técnico Integrado em Informática</strong></div><div><small>INSTITUIÇÃO</small><strong>IFRN – Campus Pau dos Ferros</strong></div><div><small>LOCALIZAÇÃO</small><strong>{dados.local}</strong></div></div></div></div></section>;
}
function Servicos() {
  return <section className="section" id="servicos"><div className="section-heading"><p className="eyebrow">O QUE POSSO FAZER</p><h2>Serviços e <span>conhecimentos.</span></h2><p className="section-sub">Áreas em que venho desenvolvendo conhecimentos durante minha formação.</p></div><div className="service-grid">{dados.servicos.map(s=>{const Icon=icones[s.icone];return <article className="service-card" key={s.id}><div className="service-icon"><Icon size={22}/></div><h3>{s.nome}</h3><p>{s.descricao}</p></article>})}</div></section>;
}
function Habilidades() {
  return <section className="section" id="habilidades"><div className="section-heading"><p className="eyebrow">MINHA CAIXA DE FERRAMENTAS</p><h2>Habilidades <span>técnicas.</span></h2></div><div className="skills-grid">{dados.habilidades.map(g=><article className="skill-card" key={g.id}><h3>{g.grupo}</h3><div className="tags">{g.itens.map(i=><span key={i}>{i}</span>)}</div></article>)}</div></section>;
}
function CardProjeto({ projeto }) {
  return <article className="project-card"><div className="project-image"><img src={projeto.imagem} alt={`Ilustração do projeto ${projeto.nome}`}/><span>{projeto.categoria}</span></div><div className="project-body"><h3>{projeto.nome}</h3><p>{projeto.descricao}</p><div className="tags">{projeto.tecnologias.map(t=><span key={t}>{t}</span>)}</div><div className="project-links"><a href={projeto.repositorio} target="_blank" rel="noreferrer"><Github size={16}/> Código <ExternalLink size={13}/></a>{projeto.demo ? <a href={projeto.demo} target="_blank" rel="noreferrer">Demo <ExternalLink size={13}/></a> : <span className="no-demo">Demo não publicada</span>}</div></div></article>;
}
function Projetos() {
  return <section className="section" id="projetos"><div className="section-heading"><p className="eyebrow">TRABALHOS SELECIONADOS</p><h2>Projetos que <span>desenvolvi.</span></h2><p className="section-sub">Uma seleção de atividades e aplicações feitas durante meus estudos.</p></div><div className="projects-grid">{dados.projetos.map(p=><CardProjeto key={p.id} projeto={p}/>)}</div></section>;
}
function Trajetoria() {
  return <section className="section" id="trajetoria"><div className="section-heading"><p className="eyebrow">MINHA CAMINHADA</p><h2>Aprendizado em <span>construção.</span></h2></div><div className="timeline">{dados.trajetoria.map(t=><article className="timeline-item" key={t.id}><div className="timeline-dot"/><div><small>{t.periodo}</small><h3>{t.titulo}</h3><p>{t.descricao}</p></div></article>)}</div></section>;
}
function Contato() {
  return <section className="section contact-section" id="contato"><div className="contact-panel"><div><p className="eyebrow">VAMOS CONVERSAR?</p><h2>Tem uma oportunidade ou projeto em mente?</h2><p>Estou aberto a aprender, colaborar e conhecer novas oportunidades na área de tecnologia.</p></div><a className="button primary" href={`mailto:${dados.email}`}>Fale comigo <ArrowUpRight size={17}/></a></div><div className="contact-links"><a href={`mailto:${dados.email}`}><Mail size={18}/><span><small>E-MAIL</small>{dados.email}</span><ArrowUpRight size={16}/></a><a href={dados.github} target="_blank" rel="noreferrer"><Github size={18}/><span><small>GITHUB</small>github.com/alan-regresso</span><ArrowUpRight size={16}/></a><div className="contact-disabled"><Linkedin size={18}/><span><small>LINKEDIN</small>Perfil ainda não disponível</span></div></div></section>;
}
function Rodape() {
  return <footer className="footer"><a className="logo" href="#inicio"><span className="logo-mark">A</span> alan<span className="logo-dot">.</span></a><p>{dados.nome} · {dados.local} · 2026</p><a href="#inicio" className="back-top">Voltar ao topo ↑</a></footer>;
}
export default function App() {
  return <><Cabecalho/><main><Inicio/><div className="section-divider"/><Sobre/><Servicos/><Habilidades/><Projetos/><Trajetoria/><Contato/></main><Rodape/></>;
}