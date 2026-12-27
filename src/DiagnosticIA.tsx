import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BrainCircuit,
  GraduationCap,
  Workflow,
  RotateCcw,
  Mail,
  Target,
} from "lucide-react";
import "./DiagnosticIA.css";

type Answer = {
  label: string;
  score: number;
};

type Question = {
  category: string;
  title: string;
  description: string;
  answers: Answer[];
};

const questions: Question[] = [
  {
    category: "VOTRE MATURITÉ IA",
    title: "Où en est votre entreprise avec l'intelligence artificielle ?",
    description: "Nous souhaitons comprendre votre niveau actuel.",
    answers: [
      { label: "Nous découvrons tout juste les possibilités de l'IA.", score: 1 },
      { label: "Quelques collaborateurs utilisent déjà des outils IA.", score: 2 },
      { label: "Nous avons commencé à intégrer l'IA dans certains processus.", score: 3 },
      { label: "L'IA fait déjà partie de plusieurs activités de l'entreprise.", score: 4 },
    ],
  },
  {
    category: "VOS ÉQUIPES",
    title: "Comment vos collaborateurs utilisent-ils l'IA ?",
    description: "L'adoption par les équipes est un facteur essentiel.",
    answers: [
      { label: "Ils ne l'utilisent pas encore.", score: 1 },
      { label: "Quelques personnes l'utilisent individuellement.", score: 2 },
      { label: "Des équipes ont commencé à développer des habitudes.", score: 3 },
      { label: "Les usages sont partagés et intégrés dans les méthodes de travail.", score: 4 },
    ],
  },
  {
    category: "VOS PROCESSUS",
    title: "Quelles tâches prennent le plus de temps à vos équipes ?",
    description: "Nous cherchons à identifier les opportunités d'automatisation.",
    answers: [
      { label: "La saisie et la mise à jour des informations.", score: 4 },
      { label: "La recherche et l'analyse de documents.", score: 4 },
      { label: "Les échanges, les comptes rendus et les relances.", score: 3 },
      { label: "Nous avons peu de tâches répétitives identifiées.", score: 1 },
    ],
  },
  {
    category: "VOS OUTILS",
    title: "Comment vos logiciels et vos données sont-ils organisés ?",
    description: "L'environnement technique influence les possibilités.",
    answers: [
      { label: "Nos informations sont dispersées dans différents outils.", score: 1 },
      { label: "Nous avons plusieurs logiciels qui communiquent peu entre eux.", score: 2 },
      { label: "Nos outils sont plutôt bien organisés.", score: 3 },
      { label: "Nos données sont structurées et nos outils sont connectés.", score: 4 },
    ],
  },
  {
    category: "VOS OBJECTIFS",
    title: "Quel est votre objectif prioritaire avec l'IA ?",
    description: "Chaque entreprise a des besoins différents.",
    answers: [
      { label: "Comprendre ce que l'IA peut apporter à notre activité.", score: 1 },
      { label: "Former nos équipes et développer leurs compétences.", score: 2 },
      { label: "Automatiser certaines tâches et gagner du temps.", score: 3 },
      { label: "Construire des outils IA adaptés à nos métiers.", score: 4 },
    ],
  },
  {
    category: "VOTRE STRATÉGIE",
    title: "Avez-vous déjà une feuille de route pour vos projets IA ?",
    description: "Nous évaluons la manière dont vos projets sont pilotés.",
    answers: [
      { label: "Non, nous ne savons pas encore par où commencer.", score: 1 },
      { label: "Nous avons quelques idées, mais pas de plan précis.", score: 2 },
      { label: "Nous avons identifié plusieurs projets prioritaires.", score: 3 },
      { label: "Nous avons une stratégie et des projets en cours.", score: 4 },
    ],
  },
];

function getProfile(score: number) {
  if (score < 40) {
    return {
      name: "Le potentiel à révéler",
      level: "PHASE DE DÉCOUVERTE",
      description:
        "Votre entreprise dispose probablement de plusieurs opportunités pour découvrir l'intelligence artificielle. La priorité est de comprendre les possibilités et d'identifier les premiers usages utiles.",
      recommendations: [
        "Identifier les tâches répétitives et chronophages.",
        "Découvrir les outils d'intelligence artificielle adaptés à vos métiers.",
        "Sensibiliser les équipes aux bons usages de l'IA.",
      ],
    };
  }

  if (score < 70) {
    return {
      name: "La dynamique est lancée",
      level: "PHASE DE PROGRESSION",
      description:
        "Votre entreprise a commencé à explorer l'intelligence artificielle. Il est maintenant temps de structurer les usages, de développer les compétences et de sélectionner les premiers projets à fort impact.",
      recommendations: [
        "Former les collaborateurs aux usages professionnels de l'IA.",
        "Prioriser les processus pouvant être automatisés.",
        "Tester des solutions sur des cas d'usage concrets.",
      ],
    };
  }

  return {
    name: "Accélérer le passage à l'échelle",
    level: "PHASE D'ACCÉLÉRATION",
    description:
      "Votre entreprise possède déjà une bonne dynamique autour de l'intelligence artificielle. L'enjeu est maintenant de consolider les solutions, de connecter les outils et de mesurer les résultats.",
    recommendations: [
      "Développer des assistants et outils IA sur mesure.",
      "Connecter les solutions à vos logiciels et données.",
      "Mesurer les gains de temps et améliorer les processus.",
    ],
  };
}

export function DiagnosticIA() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [completed, setCompleted] = useState(false);

  const totalQuestions = questions.length;
  const progress = ((currentQuestion + (completed ? 1 : 0)) / totalQuestions) * 100;

  const score = answers.reduce((total, answer) => total + answer, 0);
  const maximumScore = totalQuestions * 4;
  const percentage = Math.round((score / maximumScore) * 100);

  const profile = getProfile(percentage);

  const selectAnswer = (value: number) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion] = value;
    setAnswers(updatedAnswers);
  };

  const nextQuestion = () => {
    if (answers[currentQuestion] === undefined) return;

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompleted(true);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const restart = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setCompleted(false);
  };

  return (
    <section className="axem-diagnostic" id="diagnostic">
      <div className="diagnostic-container">

        {!started && (
          <div className="diagnostic-home">
            <div className="diagnostic-eyebrow">
              <Sparkles size={16} />
              DIAGNOSTIC DE MATURITÉ IA
            </div>

            <div className="diagnostic-home-grid">
              <div>
                <h2>
                  Votre entreprise est-elle
                  <br />
                  prête pour <em>l'IA ?</em>
                </h2>

                <p className="diagnostic-intro">
                  Découvrez où vous en êtes dans votre transformation
                  numérique et identifiez les opportunités concrètes
                  que l'intelligence artificielle peut apporter à votre activité.
                </p>

                <div className="diagnostic-benefits">
                  <div>
                    <CheckCircle2 size={18} />
                    6 questions simples
                  </div>
                  <div>
                    <CheckCircle2 size={18} />
                    Un résultat personnalisé
                  </div>
                  <div>
                    <CheckCircle2 size={18} />
                    Des recommandations concrètes
                  </div>
                </div>

                <button
                  className="diagnostic-primary"
                  onClick={() => setStarted(true)}
                >
                  Commencer mon diagnostic
                  <ArrowRight size={18} />
                </button>

                <span className="diagnostic-duration">
                  Environ 3 minutes · Gratuit
                </span>
              </div>

              <div className="diagnostic-illustration">
                <div className="diagnostic-illustration-circle">
                  <BrainCircuit size={76} strokeWidth={1.2} />
                </div>
                <div className="diagnostic-floating-card card-one">
                  <Target size={19} />
                  <span>Identifier</span>
                </div>
                <div className="diagnostic-floating-card card-two">
                  <Workflow size={19} />
                  <span>Automatiser</span>
                </div>
                <div className="diagnostic-floating-card card-three">
                  <GraduationCap size={19} />
                  <span>Développer</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {started && !completed && (
          <div className="diagnostic-quiz">
            <div className="diagnostic-quiz-top">
              <span>VOTRE DIAGNOSTIC</span>
              <span>
                QUESTION {currentQuestion + 1} / {totalQuestions}
              </span>
            </div>

            <div className="diagnostic-progress">
              <div
                className="diagnostic-progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="diagnostic-question">
              <span className="diagnostic-category">
                {questions[currentQuestion].category}
              </span>

              <h2>{questions[currentQuestion].title}</h2>

              <p>{questions[currentQuestion].description}</p>

              <div className="diagnostic-answers">
                {questions[currentQuestion].answers.map((answer, index) => (
                  <button
                    key={index}
                    className={
                      answers[currentQuestion] === answer.score &&
                      answers[currentQuestion] !== undefined
                        ? "diagnostic-answer selected"
                        : "diagnostic-answer"
                    }
                    onClick={() => selectAnswer(answer.score)}
                  >
                    <span className="answer-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{answer.label}</span>
                    <span className="answer-check">
                      <CheckCircle2 size={19} />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="diagnostic-navigation">
              <button
                className="diagnostic-back"
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft size={17} />
                Précédent
              </button>

              <button
                className="diagnostic-primary"
                onClick={nextQuestion}
                disabled={answers[currentQuestion] === undefined}
              >
                {currentQuestion === totalQuestions - 1
                  ? "Voir mon résultat"
                  : "Continuer"}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}

        {completed && (
          <div className="diagnostic-results">
            <div className="diagnostic-result-eyebrow">
              <Sparkles size={16} />
              VOTRE RÉSULTAT
            </div>

            <div className="diagnostic-result-layout">
              <div className="diagnostic-score">
                <span>VOTRE INDICE DE MATURITÉ</span>
                <strong>{percentage}%</strong>
                <div className="diagnostic-score-track">
                  <div style={{ width: `${percentage}%` }} />
                </div>
                <small>{profile.level}</small>
              </div>

              <div className="diagnostic-result-content">
                <h2>{profile.name}</h2>
                <p>{profile.description}</p>

                <div className="diagnostic-recommendations">
                  <h3>Vos prochaines étapes</h3>

                  {profile.recommendations.map((recommendation, index) => (
                    <div className="diagnostic-recommendation" key={index}>
                      <CheckCircle2 size={18} />
                      <span>{recommendation}</span>
                    </div>
                  ))}
                </div>

                <a
                  className="diagnostic-primary diagnostic-contact"
                  href={`mailto:contact@axem-ia.fr?subject=${encodeURIComponent(
                    "Mon diagnostic IA AXEM IA"
                  )}&body=${encodeURIComponent(
                    `Bonjour AXEM IA,\n\nJe viens de réaliser le diagnostic IA.\nMon résultat : ${profile.name} (${percentage}%).\n\nJe souhaiterais échanger avec vous sur les possibilités pour mon entreprise.\n\nCordialement`
                  )}`}
                >
                  Échanger avec AXEM IA
                  <Mail size={17} />
                </a>

                <button className="diagnostic-restart" onClick={restart}>
                  <RotateCcw size={15} />
                  Refaire le diagnostic
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}