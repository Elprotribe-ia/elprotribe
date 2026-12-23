import { useState } from "react";
import {
  Activity, Bot, ChevronDown, CircleHelp, Command, FolderKanban,
  LayoutDashboard, MessageSquare, Plus, Search, Settings2, ShieldCheck,
  Sparkles, TerminalSquare, Workflow, Zap,
} from "lucide-react";
import { agentRegistry } from "./core/agents";

type Section = "Accueil" | "Assistant IA" | "Agents" | "Projets" | "Terminal" | "Automatisations";

const sections: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: "Accueil", icon: LayoutDashboard },
  { label: "Assistant IA", icon: MessageSquare },
  { label: "Agents", icon: Bot },
  { label: "Projets", icon: FolderKanban },
  { label: "Terminal", icon: TerminalSquare },
  { label: "Automatisations", icon: Workflow },
];

export default function App() {
  const [section, setSection] = useState<Section>("Accueil");
  const [prompt, setPrompt] = useState("");

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Command size={21} /></div>
          <div><strong>ELPRO TRIBE</strong><span>INTELLIGENCE PLATFORM</span></div>
        </div>
        <button className="workspace-switch"><span className="workspace-dot" /> Espace personnel <ChevronDown size={15} /></button>
        <div className="nav-label">ESPACE DE TRAVAIL</div>
        <nav>
          {sections.map(({ label, icon: Icon }) => (
            <button key={label} className={section === label ? "nav-item active" : "nav-item"} onClick={() => setSection(label)}>
              <Icon size={17} /><span>{label}</span>{label === "Assistant IA" && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-note"><ShieldCheck size={16} /><span>Architecture orientée sécurité</span></div>
          <button className="nav-item"><Settings2 size={17} /><span>Paramètres</span></button>
          <button className="nav-item"><CircleHelp size={17} /><span>Centre d'aide</span></button>
          <div className="profile"><div className="avatar">E</div><div><b>ELPRO TRIBE</b><small>Espace administrateur</small></div><ChevronDown size={15} /></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">ELPRO TRIBE <span>/</span> {section}</div>
          <div className="top-actions"><span className="status"><i /> Système initialisé</span><button className="icon-button"><Search size={17} /></button><button className="help-button">Documentation <ChevronDown size={14} /></button></div>
        </header>

        {section === "Accueil" && <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14} /> VOTRE ESPACE INTELLIGENT</div><h1>Bienvenue dans <em>ELPRO TRIBE</em></h1><p className="subtitle">Un environnement unique pour réfléchir, construire et orchestrer vos projets avec l'IA.</p></div><div className="date-chip"><Activity size={15} /> Noyau applicatif · v0.1</div></div>
          <div className="hero-card">
            <div className="hero-glow" /><div className="hero-copy"><div className="hero-kicker"><span /> ASSISTANT MULTI-AGENTS</div><h2>Que souhaitez-vous<br/>construire aujourd'hui ?</h2><p>Décrivez votre objectif. L'architecture multi-agents est prête à accueillir ses moteurs IA.</p>
              <div className="prompt-box"><textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Décrivez votre idée, votre problème ou votre projet..." rows={2}/><div className="prompt-footer"><span><Zap size={14}/> Orchestration intelligente · connecteur IA à configurer</span><button disabled={!prompt.trim()} onClick={() => setSection("Assistant IA")}>Préparer la demande <span>↗</span></button></div></div>
            </div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><Bot size={34}/><span>ELPRO<br/>CORE</span></div>
          </div>
          <div className="section-heading"><div><h3>Votre environnement</h3><p>Les modules fondamentaux de la plateforme.</p></div><span className="muted-tag">STRUCTURE INITIALE</span></div>
          <div className="module-grid">
            {[
              {icon: MessageSquare,title:"Assistant central",desc:"Point d'entrée unique pour vos demandes.",state:"Interface prête"},
              {icon: Bot,title:"Agents spécialisés",desc:"Équipe d'agents organisée par expertise.",state:agentRegistry.length+" agents définis"},
              {icon: FolderKanban,title:"Projets & fichiers",desc:"Espace prévu pour organiser vos travaux.",state:"Backend à connecter"},
              {icon: TerminalSquare,title:"Terminal sécurisé",desc:"Environnement d'exécution isolé à construire.",state:"Verrouillé par défaut"},
            ].map(({icon:Icon,title,desc,state})=><article className="module-card" key={title}><div className="module-icon"><Icon size={19}/></div><div className="module-title">{title}</div><p>{desc}</p><div className="module-state"><span/> {state}</div></article>)}
          </div>
        </div>}

        {section === "Assistant IA" && <div className="content inner-page"><div className="eyebrow"><Sparkles size={14}/> CONVERSATION</div><h1>Assistant central</h1><p className="subtitle">Le point d'entrée de la future orchestration multi-agents.</p><div className="notice"><ShieldCheck size={18}/><div><b>Connexion IA non configurée</b><p>L'interface est en place. Le moteur de conversation sera activé après la création de l'API sécurisée et la configuration des clés côté serveur.</p></div></div><div className="empty-state"><div className="empty-icon"><MessageSquare size={25}/></div><h3>Votre espace de conversation</h3><p>Les conversations apparaîtront ici lorsque le service IA sera connecté.</p><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Préparez votre première demande..." rows={3}/><button className="primary-button" disabled={!prompt.trim()} onClick={()=>setPrompt("")}>Effacer le brouillon</button></div></div>}

        {section === "Agents" && <div className="content inner-page"><div className="eyebrow"><Bot size={14}/> ÉQUIPE INTELLIGENTE</div><h1>Agents spécialisés</h1><p className="subtitle">Registre initial des compétences qui seront coordonnées par l'orchestrateur.</p><div className="agent-grid">{agentRegistry.map(agent=><article className="agent-card" key={agent.id}><div className="agent-top"><div className="module-icon"><Bot size={18}/></div><span className="muted-tag">DÉFINI</span></div><h3>{agent.name}</h3><p>{agent.description}</p><div className="tags">{agent.capabilities.map(c=><span key={c}>{c}</span>)}</div></article>)}</div></div>}

        {section === "Projets" && <div className="content inner-page"><div className="eyebrow"><FolderKanban size={14}/> WORKSPACE</div><h1>Projets</h1><p className="subtitle">Un espace centralisé pour vos applications, fichiers et historiques.</p><div className="notice"><Activity size={18}/><div><b>Gestion de projets en préparation</b><p>Le modèle de données et les API de stockage seront ajoutés dans la prochaine phase. Aucun fichier n'est encore enregistré par cette interface.</p></div></div><div className="empty-state compact"><FolderKanban size={27}/><h3>Aucun projet connecté</h3><p>Le gestionnaire de projets sera activé avec le backend.</p><button className="secondary-button" disabled><Plus size={15}/> Nouveau projet · bientôt</button></div></div>}

        {section === "Terminal" && <div className="content inner-page"><div className="eyebrow"><TerminalSquare size={14}/> ENVIRONNEMENT CONTRÔLÉ</div><h1>Terminal sécurisé</h1><p className="subtitle">Exécution future dans un environnement isolé, avec permissions et limites.</p><div className="terminal-window"><div className="terminal-head"><span/><span/><span/><b>elpro-sandbox</b><small>INACTIF</small></div><div className="terminal-body"><p className="terminal-muted">ELPRO TRIBE · environnement de travail</p><p><span className="terminal-prompt">$</span> terminal --status</p><p className="terminal-output">Execution disabled: sandbox service not configured.</p><p className="terminal-muted">Aucune commande système n'est exécutée depuis le navigateur.</p></div></div></div>}

        {section === "Automatisations" && <div className="content inner-page"><div className="eyebrow"><Workflow size={14}/> WORKFLOWS</div><h1>Automatisations</h1><p className="subtitle">Des workflows composés d'étapes, d'agents et de validations.</p><div className="empty-state compact"><Workflow size={28}/><h3>Orchestration des workflows</h3><p>Le moteur d'automatisation sera ajouté après le socle API, les permissions et le journal d'exécution.</p><button className="secondary-button" disabled><Plus size={15}/> Créer un workflow · bientôt</button></div></div>}
        <footer className="footer"><span>ELPRO TRIBE <b>·</b> Plateforme indépendante</span><span>Fondation v0.1.0</span></footer>
      </section>
    </main>
  );
}
