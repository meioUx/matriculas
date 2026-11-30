import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AlertTriangle, ArrowRight, ArrowUpRight, Ban, BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, Download, ExternalLink, FileText, Gavel, HeartHandshake, Info, MapPin, Menu, Sun, UsersRound, X } from 'lucide-react';
import { siteConfig } from './data';
import { SchoolContact } from './SchoolContact';
import { SiteMotion } from './SiteMotion';
import './styles.css';
import './polo.css';

const downloads = {
  employer: { href: encodeURI('/DECLARAÇÃO DO HORÁRIO DE TRABALHO ANEXO III.docx'), file: 'Declaração do horário de trabalho (Anexo III).docx' },
  autonomous: { href: encodeURI('/DECLARAÇÃO AUTÔNOMO.docx'), file: 'Declaração de autônomo.docx' },
};

const schedule = [
  { turmas: 'Berçário I e II', date: '03/12/2026', weekday: 'quinta-feira' },
  { turmas: 'Maternal I e II', date: '04/12/2026', weekday: 'sexta-feira' },
  { turmas: 'Jardim I e II', date: '10/12/2026', weekday: 'quinta-feira' },
];

const locations = [
  { region: 'Região Norte', place: 'CTC', address: 'Rua Itália, nº 1059', district: 'Bairro das Nações' },
  { region: 'Região Central', place: 'Secretaria de Educação', address: 'Rua Dom Miguel, nº 600', district: 'Bairro Vila Real' },
  { region: 'Região Sul', place: 'Subprefeitura', address: 'Rua Emanuel Rebelo dos Santos, nº 1071', district: 'Bairro da Barra' },
];

const DownloadLink = ({ item, label }: { item: { href: string; file: string }; label: string }) =>
  <a className="polo-download" href={item.href} download={item.file}><Download size={15}/>{label}<small>DOCX</small></a>;

function PoloPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <div className="gov-bar"><div className="container">Prefeitura de Balneário Camboriú <span>Secretaria Municipal de Educação <span className="gov-sep">|</span> <a href={siteConfig.digitalUrl} target="_blank" rel="noreferrer">BC Digital <ArrowUpRight size={12}/><span className="sr-only"> (abre em nova aba)</span></a></span></div></div>
    <header><div className="container header-inner"><a className="brand" href="/" aria-label="BC Educar — página inicial"><img src="/logo-governo.png" alt="Governo Municipal de Balneário Camboriú"/><span className="brand-divider"/><img className="bc-educar-logo" src="/logo-bc-educar.png" alt="BC Educar" width="2097" height="891"/></a><nav aria-label="Navegação principal" className={menuOpen ? 'nav open' : 'nav'}>{[['Cronograma', '#cronograma'], ['Documentação', '#documentacao'], ['Critérios', '#criterios'], ['Locais', '#locais'], ['Rematrícula', '/']].map(([label, href]) => <a href={href} onClick={() => setMenuOpen(false)} key={href}>{label}</a>)}<a className="button small primary" href="#locais" onClick={() => setMenuOpen(false)}>Onde comparecer</a></nav><button className="menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div></header>
    <main id="conteudo">
      <section className="hero polo-hero" id="inicio"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><span/> Educação Infantil · Janeiro de 2027</div><h1>Polo de Férias 2027</h1><p className="hero-lead">Matrícula presencial no Setor de Vagas</p><p>A Secretaria Municipal de Educação informa às famílias que manifestaram interesse no Polo de Férias que deverão comparecer ao Setor de Vagas de sua região, nas datas abaixo, para apresentar a documentação e efetivar a matrícula.</p><div className="hero-actions"><a className="button primary" href="#cronograma"><CalendarDays size={19}/> Ver cronograma</a><a className="text-link" href="#documentacao">Documentos necessários <ArrowRight size={17}/></a></div><div className="hero-meta"><span><UsersRound size={16}/> Crianças de 0 a 5 anos</span><span><Clock3 size={16}/> Atendimento das 8h às 18h</span><span><MapPin size={16}/> Três regiões</span></div></div>
        <aside className="polo-hero-card" aria-label="Período de funcionamento do Polo de Férias"><span className="polo-sun" aria-hidden="true"><Sun size={34}/></span><span className="polo-card-label">O Polo de Férias funciona de</span><strong>04 de janeiro<br/>a 05 de fevereiro<span> de 2027</span></strong><ul><li><CheckCircle2 size={16}/> Atendimento no mesmo turno da matrícula de 2027</li><li><CheckCircle2 size={16}/> Lista das crianças inscritas: <b>28/12/2026</b></li></ul><small>Conforme item 4 do Edital nº 05/2026.</small></aside></div></section>

      <section className="calendar-section" id="cronograma"><div className="container"><div className="section-heading"><div><span className="section-kicker"><CalendarDays size={17}/> 1. Cronograma</span><h2>Quando comparecer?</h2><p>As turmas indicadas correspondem àquelas que as crianças irão frequentar em 2027.</p></div><a className="document-link" href={siteConfig.editalUrl} target="_blank" rel="noreferrer"><FileText size={17}/> Edital nº 05/2026 <ArrowUpRight size={15}/><span className="sr-only"> (PDF, abre em nova aba)</span></a></div>
        <div className="calendar-panel polo-schedule"><div className="polo-round"><span className="polo-round-badge">1ª convocação</span><span>Novas convocações poderão ocorrer e serão divulgadas pela Secretaria Municipal de Educação.</span></div><div className="polo-dates">{schedule.map(item => <div className="polo-date" key={item.turmas}><span><UsersRound size={18}/>{item.turmas}</span><strong>{item.date}</strong><small>{item.weekday}</small></div>)}<div className="polo-date polo-date-appeal"><span><Gavel size={18}/>Solicitação de recursos</span><strong>11/12/2026</strong><small>sexta-feira</small></div></div>
          <div className="calendar-foot"><Info size={16}/><span>Compareça ao Setor de Vagas da sua região, no horário das 8h às 18h.</span><span className="year-label">Matrícula 2026 → Polo de Férias 2027</span></div></div>
        <p className="polo-note"><Info size={17}/><span><strong>Funcionamento:</strong> o atendimento ocorre de 04 de janeiro a 05 de fevereiro de 2027, no mesmo turno definido para a matrícula do ano letivo de 2027. A listagem das crianças inscritas será publicada em 28 de dezembro de 2026.</span></p></div></section>

      <section className="section" id="documentacao"><div className="container documents-grid"><div className="section-intro"><span className="section-kicker"><FileText size={17}/> 2. Documentação necessária</span><h2>O que levar no dia da matrícula</h2><p>Para a matrícula no Polo de Férias, deverão ser apresentados os documentos ao lado.</p><div className="file-tip"><Info size={20}/><p>Baixe, preencha e leve as declarações. Para assinatura digital, leve o documento no celular.</p></div>
          <div className="polo-warning"><AlertTriangle size={20}/><p><strong>Importante:</strong> os responsáveis deverão comprovar que estarão em efetivo exercício de suas atividades profissionais durante o mês de janeiro de 2027.</p></div></div>
        <div className="document-checklist polo-docs"><h3>Documentos dos responsáveis legais</h3><p className="checklist-hint">Apresente os documentos de cada responsável legal.</p>
          <ul>
            <li><span className="polo-doc-icon"><BriefcaseBusiness size={19}/></span><div><strong>CTPS atualizada dos responsáveis legais</strong><small>Com registro do contrato de trabalho vigente (apresentar somente o original) ou versão digital.</small></div></li>
            <li><span className="polo-doc-icon"><FileText size={19}/></span><div><strong>Declaração emitida pelo empregador</strong><small>Informando o horário de trabalho.</small><DownloadLink item={downloads.employer} label="Baixar modelo (Anexo III)"/></div></li>
            <li><span className="polo-doc-icon"><HeartHandshake size={19}/></span><div><strong>Autônomos, profissionais liberais, informais ou eventuais</strong><small>Declaração informando a atividade exercida, o local de trabalho, a renda média mensal e o horário de trabalho, com assinatura reconhecida em cartório ou assinatura digital.</small><DownloadLink item={downloads.autonomous} label="Baixar declaração de autônomo"/></div></li>
            <li><span className="polo-doc-icon"><FileText size={19}/></span><div><strong>Comprovante de inscrição e situação cadastral do CNPJ</strong><small>Quando houver.</small></div></li>
          </ul></div></div></section>

      <section className="section how-section" id="criterios"><div className="container"><div className="section-heading"><div><span className="section-kicker"><HeartHandshake size={17}/> 3. Critérios para atendimento</span><h2>Quem pode ser atendido no Polo de Férias</h2></div></div>
        <div className="review-info polo-criteria"><Info size={21}/><div className="enrollment-continuity"><p>Para atendimento no Polo de Férias, destinado às <strong>crianças de 0 a 5 anos</strong>, os responsáveis deverão comprovar que <strong>nenhum integrante do núcleo familiar, civilmente capaz, possui condições de assumir os cuidados da criança</strong> durante o período de férias.</p></div></div></div></section>

      <section className="section review-section" id="atencao"><div className="container"><div className="section-heading"><div><span className="section-kicker"><AlertTriangle size={17}/> 4. Atenção!</span><h2>Leia antes de comparecer</h2><p>Pontos que podem impedir o atendimento ou cancelar a matrícula.</p></div></div>
        <div className="review-grid"><article className="review-state approved"><CheckCircle2/><h3>Interesse manifestado</h3><p>Somente serão contempladas as crianças cujos responsáveis manifestaram interesse no Polo de Férias durante o período de rematrículas.</p></article><article className="review-state pending"><Ban/><h3>Fila Única</h3><p>Crianças convocadas pela Fila Única para ingresso na Rede Municipal de Ensino em 2027 não terão direito ao atendimento no Polo de Férias.</p></article><article className="review-state rejected"><Gavel/><h3>Documentação falsa</h3><p>A apresentação de documentação falsa ou adulterada implicará o cancelamento da inscrição e da matrícula, sujeitando o responsável às penalidades legais.</p></article></div></div></section>

      <section className="section polo-locations" id="locais"><div className="container"><div className="section-heading"><div><span className="section-kicker"><MapPin size={17}/> 5. Locais de atendimento</span><h2>Onde fazer a matrícula</h2><p>Procure o Setor de Vagas da sua região.</p></div><span className="polo-hours"><Clock3 size={17}/> Atendimento das 8h às 18h</span></div>
        <div className="polo-location-grid">{locations.map(l => <article className="polo-location" key={l.region}><span className="polo-location-icon"><MapPin size={22}/></span><h3>{l.region}</h3><strong>{l.place}</strong><p>{l.address}<br/>{l.district}</p></article>)}</div></div></section>

      <SchoolContact/>
      <section className="support-section" id="ajuda"><div className="container support-inner"><div className="support-symbol"><Sun size={35}/></div><div><h2>Precisa de mais informações?</h2><p>Consulte o item 4 do Edital nº 05/2026 ou fale com o Setor de Vagas da sua região.</p></div><div className="support-actions"><a className="button white" href={siteConfig.editalUrl} target="_blank" rel="noreferrer">Abrir o edital <ExternalLink size={16}/><span className="sr-only"> (PDF, abre em nova aba)</span></a><a href="/">Voltar para a rematrícula 2027 <ArrowRight size={14}/></a></div></div></section>
    </main>
    <footer><div className="container footer-top"><img src="/logo-governo.png" alt="Governo Municipal de Balneário Camboriú"/><div><strong>BC Educar · Polo de Férias 2027</strong><p>Prefeitura Municipal de Balneário Camboriú<br/>Secretaria Municipal de Educação</p></div><div className="footer-links"><a href="/">Rematrícula 2027 <ArrowUpRight size={14}/></a><a href={siteConfig.editalUrl} target="_blank" rel="noreferrer">Edital completo <ArrowUpRight size={14}/><span className="sr-only"> (PDF, abre em nova aba)</span></a></div></div><div className="container footer-bottom">SECRETARIA MUNICIPAL DE EDUCAÇÃO · Prefeitura de Balneário Camboriú<span>Um novo ano. Novas possibilidades.</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><SiteMotion><PoloPage/></SiteMotion></React.StrictMode>);
