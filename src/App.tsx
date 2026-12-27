import { useState, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Bot,
  Check,
  ChevronDown,
  FileSearch,
  GraduationCap,
  Layers3,
  LockKeyhole,
  Menu,
  MessageCircle,
  Network,
  Plus,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import "./App.css";
import { DiagnosticIA } from "./DiagnosticIA";

const LOGO_BLUE =
  "https://dossiers.axem-ia.fr/epreuve-chef-de-projet-ia/logo-axem-ia-bleu.png";
const LOGO_CREAM =
  "https://dossiers.axem-ia.fr/epreuve-chef-de-projet-ia/logo-axem-ia-creme.png";

const services = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "Conseil & stratégie",
    description:
      "Identifier les opportunités utiles, comprendre vos processus et définir une feuille de route adaptée à votre entreprise.",
    tag: "PRENDRE DU RECUL",
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "Formation des équipes",
    description:
      "Apprendre à utiliser les bons outils IA à partir de situations concrètes, de vrais documents et de vos métiers.",
    tag: "MONTER EN COMPÉTENCE",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Agents & automatisations",
    description:
      "Créer des assistants et des workflows capables de prendre en charge certaines tâches répétitives.",
    tag: "PASSER À L'ACTION",
  },
  {
    number: "04",
    icon: Layers3,
    title: "Outils sur mesure",
    description:
      "Concevoir des outils adaptés à vos usages et connecter l'IA à votre environnement de travail.",
    tag: "CONSTRUIRE POUR VOUS",
  },
];

const examples = [
  {
    icon: FileSearch,
    category: "DOCUMENTS & APPELS D'OFFRES",
    title: "Retrouver l'essentiel dans des dossiers volumineux.",
    description:
      "Analyser des documents, extraire les informations importantes et préparer une synthèse structurée.",
    result: "Une première lecture plus rapide et des informations mieux organisées.",
  },
  {
    icon: Zap,
    category: "AUTOMATISATION",
    title: "Éviter les tâches qui se répètent.",
    description:
      "Faire circuler les informations entre plusieurs outils et automatiser certaines étapes d'un processus.",
    result: "Moins de ressaisie et des processus plus fluides.",
  },
  {
    icon: MessageCircle,
    category: "COMMUNICATION",
    title: "Préparer des réponses plus facilement.",
    description:
      "Aider à rédiger, reformuler, résumer des échanges et préparer des contenus adaptés à votre activité.",
    result: "Un point de départ structuré, à relire et valider par vos équipes.",
  },
  {
    icon: Network,
    category: "CONNAISSANCE INTERNE",
    title: "Retrouver ce que l'entreprise sait déjà.",
    description:
      "Interroger une base documentaire pour retrouver une information, une procédure ou un document existant.",
    result: "Une information plus accessible et mieux exploitée.",
  },
];

const steps = [
  {
    number: "01",
    title: "Échange",
    text: "Un premier échange pour comprendre votre entreprise, vos équipes et vos outils.",
    detail:
      "On commence par vous écouter. Quels sont vos objectifs ? Quelles tâches prennent trop de temps ? Quels outils utilisez-vous déjà ?",
  },
  {
    number: "02",
    title: "Diagnostic IA",
    text: "Identifier les usages qui peuvent réellement faire gagner du temps.",
    detail:
      "On analyse vos processus métier pour distinguer les opportunités pertinentes des automatisations inutiles.",
  },
  {
    number: "03",
    title: "Construction & formation",
    text: "Créer les solutions et apprendre à vos équipes à les utiliser.",
    detail:
      "Les solutions sont testées dans votre contexte. Les équipes découvrent les outils et apprennent à les intégrer dans leur quotidien.",
  },
  {
    number: "04",
    title: "Suivi",
    text: "Rester à vos côtés pour faire évoluer les usages dans le temps.",
    detail:
      "On observe ce qui fonctionne, on ajuste les outils et on accompagne les équipes pour ancrer les nouvelles pratiques.",
  },
];

const faqs = [
  {
    question: "Faut-il déjà connaître l'intelligence artificielle ?",
    answer:
      "Non. L'accompagnement peut commencer de zéro. L'objectif est de rendre les outils compréhensibles et directement utiles, quel que soit le niveau de départ.",
  },
  {
    question: "À quels types d'entreprises s'adresse AXEM IA ?",
    answer:
      "L'approche s'adapte aux entreprises, à leurs métiers, à leurs équipes et à leurs outils. Le premier échange permet de vérifier si les besoins correspondent aux solutions envisageables.",
  },
  {
    question: "Est-ce que l'IA va remplacer mes collaborateurs ?",
    answer:
      "L'objectif est d'abord d'aider les équipes à réduire certaines tâches répétitives, retrouver plus facilement l'information et gagner en autonomie. Les collaborateurs gardent leur expertise et la validation des décisions.",
  },
  {
    question: "Peut-on utiliser nos propres documents ?",
    answer:
      "Oui, selon la nature des documents, les outils disponibles et les règles de sécurité de l'entreprise. Le cadre d'utilisation doit être défini avant le déploiement.",
  },
  {
    question: "Comment commencer ?",
    answer:
      "Un premier échange permet de présenter votre activité et vos enjeux. AXEM IA peut ensuite identifier les pistes de travail adaptées à votre situation.",
  },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <img
      className="brand-logo"
      src={light ? LOGO_CREAM : LOGO_BLUE}
      alt="AXEM IA"
    />
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function OrbitalVisual() {
  return (
    <div className="orbital-visual">
      <div className="orbital-halo" />
      <motion.div
        className="orbit orbit-one"
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="orbit orbit-two"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="orbit orbit-three"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="orbital-core"
        animate={{ scale: [1, 1.045, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Bot size={48} strokeWidth={1.4} />
        <strong>AXEM IA</strong>
        <span>INTELLIGENCE EN ACTION</span>
      </motion.div>
      <span className="orbit-label orbit-label-top">COMPRENDRE</span>
      <span className="orbit-label orbit-label-right">CONSTRUIRE</span>
      <span className="orbit-label orbit-label-bottom">TRANSMETTRE</span>
      <span className="orbit-label orbit-label-left">ACCOMPAGNER</span>
      <i className="orbit-star star-one" />
      <i className="orbit-star star-two" />
      <i className="orbit-star star-three" />
    </div>
  );
}

function WorkflowDemo() {
  const [active, setActive] = useState(0);

  const demoSteps = [
    {
      label: "Un document arrive",
      title: "Une facture est déposée.",
      text: "Le système détecte un nouveau document dans le dossier partagé.",
      output: "Facture fournisseur · PDF",
      icon: FileSearch,
    },
    {
      label: "L'IA analyse",
      title: "Les informations sont extraites.",
      text: "Le système repère le fournisseur, la date, le montant et les éléments utiles.",
      output: "Fournisseur · Date · Montant · TVA",
      icon: BrainCircuit,
    },
    {
      label: "Les données sont contrôlées",
      title: "Les informations sont organisées.",
      text: "Les données extraites sont comparées aux informations disponibles.",
      output: "Informations structurées",
      icon: ShieldCheck,
    },
    {
      label: "Une personne valide",
      title: "L'équipe garde le contrôle.",
      text: "Un collaborateur vérifie les informations avant leur intégration.",
      output: "Validation humaine requise",
      icon: Check,
    },
  ];

  const ActiveIcon = demoSteps[active].icon;

  return (
    <div className="workflow-demo">
      <div className="workflow-top">
        <div className="window-dots">
          <i />
          <i />
          <i />
        </div>
        <span>EXEMPLE DE FLUX AUTOMATISÉ</span>
        <span className="simulation-label">
          <i /> SIMULATION
        </span>
      </div>

      <div className="workflow-content">
        <div className="workflow-navigation">
          {demoSteps.map((step, index) => (
            <button
              key={step.label}
              className={active === index ? "workflow-tab active" : "workflow-tab"}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>
              {step.label}
              <i>{index < active ? "✓" : ""}</i>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="workflow-result"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <div className="workflow-icon">
              <ActiveIcon size={28} />
            </div>
            <span className="mini-label">ÉTAPE 0{active + 1}</span>
            <h3>{demoSteps[active].title}</h3>
            <p>{demoSteps[active].text}</p>
            <div className="workflow-output">
              <span>RÉSULTAT</span>
              <strong>{demoSteps[active].output}</strong>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="workflow-bottom">
        <span>Illustration pédagogique — fonctionnement selon le contexte de l'entreprise.</span>
        <div>
          <button
            disabled={active === 0}
            onClick={() => setActive((value) => Math.max(0, value - 1))}
          >
            Retour
          </button>
          <button
            className="workflow-next"
            onClick={() => setActive((value) => (value + 1) % demoSteps.length)}
          >
            {active === 3 ? "Recommencer" : "Étape suivante"}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <motion.div className="reading-progress" style={{ width: progress }} />

      <header className="site-header">
        <a href="#accueil" className="logo-link">
          <Logo />
        </a>

        <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"}>
          <a href="#approche" onClick={() => setMobileMenu(false)}>Notre approche</a>
          <a href="#expertises" onClick={() => setMobileMenu(false)}>Expertises</a>
          <a href="#usages" onClick={() => setMobileMenu(false)}>Cas d'usage</a>
          <a href="#methode" onClick={() => setMobileMenu(false)}>Méthode</a>
          <a href="#equipe" onClick={() => setMobileMenu(false)}>L'équipe</a>
          <a href="#diagnostic" onClick={() => setMobileMenu(false)}>Diagnostic IA</a>
        </nav>

        <a className="header-button" href="#contact">
          Parlons de votre projet <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          aria-label="Ouvrir le menu"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section" id="accueil">
          <div className="hero-kicker">
            <span><i /> CONSEIL · FORMATION · SOLUTIONS IA</span>
            <span>RENDRE L'IA SIMPLE, RENTABLE ET ACTIONNABLE.</span>
          </div>

          <div className="hero-grid">
            <Reveal className="hero-copy">
              <span className="eyebrow blue-text">
                <Sparkles size={15} /> L'IA AU SERVICE DE VOTRE MÉTIER
              </span>
              <h1>
                Et si l'IA
                <br />
                <em>travaillait</em>
                <br />
                pour vous ?
              </h1>
              <p>
                Former vos équipes, simplifier vos processus et construire
                des outils qui répondent aux vrais besoins de votre entreprise.
              </p>
              <div className="hero-actions">
                <a className="button-blue" href="#contact">
                  Découvrir AXEM IA <ArrowUpRight size={17} />
                </a>
                <a className="simple-link" href="#approche">
                  Explorer <ArrowDown size={15} />
                </a>
                <a className="button-blue" href="#diagnostic">
                  Faire mon diagnostic IA <BrainCircuit size={17} />
                </a>
              </div>
            </Reveal>

            <Reveal className="hero-art" delay={0.15}>
              <OrbitalVisual />
            </Reveal>
          </div>

          <div className="hero-bottom">
            <span>DE L'IDÉE À L'UTILISATION CONCRÈTE.</span>
            <span>01 — AXEM IA</span>
          </div>
        </section>

        {/* APPROCHE */}
        <section className="approach-section section-cream" id="approche">
          <div className="section-topline">
            <span>01 / NOTRE CONVICTION</span>
            <span>PARTIR DU TERRAIN</span>
          </div>

          <div className="approach-grid">
            <Reveal>
              <p className="eyebrow">L'IA N'EST PAS UNE FIN EN SOI</p>
              <h2>
                La bonne idée.
                <br />
                <em>Le bon usage.</em>
              </h2>
            </Reveal>

            <Reveal className="approach-text" delay={0.12}>
              <p className="big-paragraph">
                L'intelligence artificielle ne doit pas ajouter de la
                complexité. Elle doit en enlever.
              </p>
              <p>
                AXEM IA accompagne les entreprises pour identifier les
                opportunités, former les collaborateurs et concevoir des
                solutions adaptées à leur quotidien.
              </p>
              <a className="underlined-link" href="#methode">
                Découvrir la méthode <ArrowUpRight size={16} />
              </a>
            </Reveal>
          </div>

          <div className="principle-row">
            <div>
              <span>01</span>
              <strong>Comprendre</strong>
              <p>Les besoins et les réalités du terrain.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Construire</strong>
              <p>Des solutions utiles et adaptées.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Transmettre</strong>
              <p>Les compétences pour les faire durer.</p>
            </div>
          </div>
        </section>

        {/* ACCOMPAGNEMENT */}
        <section className="support-section">
          <div className="support-visual">
            <div className="support-photo-art">
              <div className="photo-caption">L'IA SE CONSTRUIT ENSEMBLE</div>
              <div className="meeting-board">
                <span>ATELIER AXEM IA</span>
                <strong>Comprendre.</strong>
                <strong>Expérimenter.</strong>
                <strong>Avancer.</strong>
                <div className="board-line" />
                <div className="board-dots"><i /><i /><i /></div>
              </div>
              <div className="floating-note">
                <span><i /> ENSEMBLE</span>
                Vos équipes au centre du projet.
              </div>
            </div>
          </div>

          <Reveal className="support-copy">
            <p className="eyebrow">ACCOMPAGNER</p>
            <h2>
              On reste <em>à vos côtés.</em>
            </h2>
            <p>
              Du premier échange au suivi, vous avancez avec des interlocuteurs
              qui comprennent vos enjeux et vous aident à transformer les idées
              en usages concrets.
            </p>
            <div className="founders-inline">
              <div className="founder-initials">
                <span>CP</span>
                <span>AZ</span>
              </div>
              <strong>Clément et Alexis</strong>
            </div>
            <a className="button-blue" href="#equipe">
              Rencontrer l'équipe <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </section>

        {/* EXPERTISES */}
        <section className="expertise-section section-blue" id="expertises">
          <div className="section-topline light">
            <span>02 / NOS EXPERTISES</span>
            <span>DE LA RÉFLEXION À L'ACTION</span>
          </div>

          <Reveal>
            <p className="eyebrow">CE QUE NOUS FAISONS</p>
            <h2>
              L'IA, du premier
              <br />
              <em>pas au terrain.</em>
            </h2>
            <p className="section-intro">
              Une approche qui associe compréhension des besoins,
              développement de solutions et montée en compétences.
            </p>
          </Reveal>

          <div className="expertise-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal className="expertise-card" key={service.number} delay={index * 0.08}>
                  <div className="expertise-card-top">
                    <span>{service.number}</span>
                    <Icon size={27} strokeWidth={1.5} />
                  </div>
                  <span className="expertise-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ArrowUpRight className="card-arrow" size={20} />
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* CAS D'USAGE */}
        <section className="examples-section section-cream" id="usages">
          <div className="section-topline">
            <span>03 / EXEMPLES CONCRETS</span>
            <span>DES USAGES MÉTIER</span>
          </div>

          <Reveal className="examples-heading">
            <div>
              <p className="eyebrow">L'IA EN SITUATION RÉELLE</p>
              <h2>
                Moins de
                <br />
                <em>friction.</em>
              </h2>
            </div>
            <p>
              Chaque entreprise a ses propres contraintes. Voici quelques
              exemples de situations dans lesquelles l'IA peut aider les
              équipes à travailler autrement.
            </p>
          </Reveal>

          <div className="examples-list">
            {examples.map((example, index) => {
              const Icon = example.icon;
              return (
                <Reveal className="example-row" key={example.category} delay={index * 0.05}>
                  <div className="example-icon"><Icon size={23} /></div>
                  <div className="example-content">
                    <span>{example.category}</span>
                    <h3>{example.title}</h3>
                    <p>{example.description}</p>
                    <details>
                      <summary>
                        Un exemple de bénéfice <Plus size={15} />
                      </summary>
                      <p className="example-result">{example.result}</p>
                    </details>
                  </div>
                  <span className="example-number">0{index + 1}</span>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* DEMONSTRATION */}
        <section className="demo-section section-ink">
          <div className="section-topline light">
            <span>04 / DÉMONSTRATION</span>
            <span>VOIR L'IA EN ACTION</span>
          </div>
          <Reveal>
            <p className="eyebrow">UNE TÂCHE, PLUSIEURS ÉTAPES</p>
            <h2>
              De la tâche manuelle
              <br />
              au <em>flux intelligent.</em>
            </h2>
            <p className="section-intro">
              Explorez un exemple de traitement automatisé d'une facture.
              Cliquez sur les étapes pour voir comment le processus avance.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <WorkflowDemo />
          </Reveal>
        </section>

        {/* METHODE */}
        <section className="method-section section-cream" id="methode">
          <div className="section-topline">
            <span>05 / NOTRE MÉTHODE</span>
            <span>UN ACCOMPAGNEMENT STRUCTURÉ</span>
          </div>

          <div className="method-layout">
            <Reveal className="method-heading">
              <p className="eyebrow">UNE DÉMARCHE PRAGMATIQUE</p>
              <h2>
                Un premier
                <br />
                échange,
                <br />
                <em>puis on avance.</em>
              </h2>
              <div className="method-illustration">
                <div className="method-orbit" />
                <div className="method-orbit inner" />
                <div className="method-center"><Sparkles size={30} /></div>
                <span className="method-orbit-word">AXEM IA</span>
              </div>
            </Reveal>

            <div className="method-steps">
              {steps.map((step, index) => (
                <div className="method-step" key={step.number}>
                  <button
                    className={activeStep === index ? "method-step-button selected" : "method-step-button"}
                    onClick={() => setActiveStep(activeStep === index ? -1 : index)}
                    aria-expanded={activeStep === index}
                  >
                    <span className="step-number">{step.number}</span>
                    <span className="step-copy">
                      <strong>{step.title}</strong>
                      <span>{step.text}</span>
                    </span>
                    <ChevronDown size={20} />
                  </button>
                  <AnimatePresence>
                    {activeStep === index && (
                      <motion.div
                        className="method-detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p>{step.detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FORMATION */}
        <section className="training-section section-blue" id="formation">
          <div className="section-topline light">
            <span>06 / FORMATION</span>
            <span>FAIRE GRANDIR LES COMPÉTENCES</span>
          </div>

          <div className="training-layout">
            <Reveal>
              <p className="eyebrow">APPRENDRE EN FAISANT</p>
              <h2>
                Une IA utile
                <br />
                est une IA
                <br />
                <em>adoptée.</em>
              </h2>
              <p className="training-description">
                Former les équipes sur leurs propres cas d'usage, découvrir
                les outils et apprendre à les intégrer dans les pratiques
                quotidiennes.
              </p>
              <a className="button-light" href="#contact">
                Parler de formation <ArrowUpRight size={16} />
              </a>
            </Reveal>

            <Reveal className="training-visual" delay={0.12}>
              <motion.div
                className="training-circle"
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              >
                <span className="training-point point-a">DÉCOUVRIR</span>
                <span className="training-point point-b">PRATIQUER</span>
                <span className="training-point point-c">APPLIQUER</span>
                <div className="training-core">
                  <GraduationCap size={43} />
                  <strong>APPRENDRE</strong>
                </div>
              </motion.div>
            </Reveal>
          </div>

          <div className="training-footer">
            <span><Check size={16} /> Des cas concrets</span>
            <span><Check size={16} /> Des exercices métier</span>
            <span><Check size={16} /> Des usages responsables</span>
            <span><Check size={16} /> Une montée en autonomie</span>
          </div>
        </section>

        {/* EQUIPE */}
        <section className="team-section section-ink" id="equipe">
          <div className="section-topline light">
            <span>07 / QUI SOMMES-NOUS ?</span>
            <span>DEUX ASSOCIÉS, UN INTERLOCUTEUR</span>
          </div>

          <div className="team-layout">
            <Reveal className="team-copy">
              <p className="eyebrow">UNE APPROCHE HUMAINE</p>
              <h2>
                Deux associés.
                <br />
                <em>Un même cap.</em>
              </h2>
              <p>
                Clément Predo et Alexis Zeitoun accompagnent les entreprises
                dans leur adoption de l'intelligence artificielle. Une
                relation directe, de la compréhension du besoin au suivi.
              </p>
              <a className="button-light" href="#contact">
                Faire connaissance <ArrowUpRight size={16} />
              </a>
            </Reveal>

            <Reveal className="team-visual" delay={0.15}>
              <div className="team-graphic">
                <div className="team-graphic-top">
                  <span>AXEM IA / ÉQUIPE</span>
                  <span>01 — 02</span>
                </div>
                <div className="team-graphic-main">
                  <div className="team-person">
                    <div className="person-circle person-one">CP</div>
                    <strong>Clément Predo</strong>
                    <span>STRATÉGIE & FORMATION</span>
                  </div>
                  <div className="team-connector"><i /></div>
                  <div className="team-person">
                    <div className="person-circle person-two">AZ</div>
                    <strong>Alexis Zeitoun</strong>
                    <span>TECHNOLOGIE & DÉPLOIEMENT</span>
                  </div>
                </div>
                <div className="team-graphic-bottom">
                  <span>CONSEIL</span><span>FORMATION</span><span>CONSTRUCTION</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* MAITRISE */}
        <section className="control-section section-cream">
          <div className="section-topline">
            <span>08 / CONFIANCE & MAÎTRISE</span>
            <span>GARDER LE CONTRÔLE</span>
          </div>
          <Reveal>
            <p className="eyebrow">L'IA ASSISTE. L'ENTREPRISE DÉCIDE.</p>
            <h2>
              Avancer avec l'IA.
              <br />
              <em>Garder la maîtrise.</em>
            </h2>
          </Reveal>
          <div className="control-grid">
            <div><ShieldCheck /><strong>Des usages encadrés</strong><p>Définir les règles, les accès et les usages autorisés.</p></div>
            <div><FileSearch /><strong>Des réponses vérifiables</strong><p>Retrouver les sources et contrôler les résultats.</p></div>
            <div><LockKeyhole /><strong>Des choix adaptés</strong><p>Choisir les outils selon vos besoins et contraintes.</p></div>
            <div><Check /><strong>Une validation humaine</strong><p>Garder la main sur les décisions qui engagent l'entreprise.</p></div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq-section section-ink">
          <div className="section-topline light">
            <span>09 / QUESTIONS FRÉQUENTES</span>
            <span>AVANT DE SE LANCER</span>
          </div>
          <div className="faq-layout">
            <Reveal>
              <p className="eyebrow">ON FAIT LE POINT</p>
              <h2>
                Des questions ?
                <br />
                <em>On en parle.</em>
              </h2>
              <p className="faq-intro">
                Chaque entreprise avance à son rythme. Le premier échange
                sert à comprendre votre contexte.
              </p>
            </Reveal>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className="faq-item" key={faq.question}>
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    aria-expanded={activeFaq === index}
                  >
                    {faq.question}
                    <Plus className={activeFaq === index ? "faq-plus rotated" : "faq-plus"} size={20} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === index && (
                      <motion.div
                        className="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIAGNOSTIC IA */}
        <DiagnosticIA />

        {/* CONTACT */}
        <section className="contact-section section-blue" id="contact">
          <div className="contact-decoration">
            <div />
            <div />
            <div />
          </div>
          <div className="section-topline light">
            <span>10 / PASSER À L'ACTION</span>
            <span>LE PREMIER PAS</span>
          </div>
          <Reveal className="contact-content">
            <p className="eyebrow">ET SI ON REGARDAIT VOS PROCESSUS AUTREMENT ?</p>
            <h2>
              Parlons de
              <br />
              <em>vos projets.</em>
            </h2>
            <p>
              Une tâche répétitive, un projet à construire ou une équipe à
              former ? Le premier pas, c'est d'en discuter.
            </p>
            <a
              className="button-light"
              href="mailto:contact@axem-ia.fr?subject=Échange%20sur%20un%20projet%20IA"
            >
              Écrire à AXEM IA <ArrowUpRight size={17} />
            </a>
          </Reveal>
          <div className="contact-bottom">
            <span>AXEM IA — CONSEIL · FORMATION · CONSTRUCTION</span>
            <span>RENDRE L'IA SIMPLE, RENTABLE ET ACTIONNABLE.</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#accueil"><Logo light /></a>
        <span>© {new Date().getFullYear()} AXEM IA</span>
        <span>Intelligence artificielle, côté terrain.</span>
        <a href="#accueil">Retour en haut <ArrowUpRight size={14} /></a>
      </footer>
    </>
  );
}