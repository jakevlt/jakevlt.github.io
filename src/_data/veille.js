// Veille technologique : sujet, méthode et dernières synthèses (de la plus récente à la plus ancienne).
// La date est celle de l'événement ou de la publication suivie.
export default {
  sujet: "L'IA et la cybersécurité dans le développement logiciel",
  problematique:
    "Comment profiter des outils d'IA tout en protégeant ses applications et sa chaîne de développement ?",
  methode:
    "Google Alertes et LinkedIn (ANSSI, CERT-FR, OpenAI, experts) chaque jour, vidéos YouTube (Underscore_, Micode, Grafikart) et une synthèse rédigée chaque mois.",
  syntheses: [
    {
      date: "2026-12-02",
      titre: "AI Act : deux nouvelles interdictions entrent en application",
      theme: "Intelligence artificielle",
      resume:
        "Depuis le 2 décembre 2026, l'AI Act interdit les systèmes d'IA servant à créer, sans consentement, des images ou vidéos intimes réalistes d'une personne, ainsi que les contenus pédocriminels générés. Les outils génératifs déjà sur le marché doivent aussi marquer leurs contenus comme générés par IA.",
      retenir: "Une application qui génère du contenu doit prévoir dès la conception des garde-fous et un marquage des contenus.",
      sources: [{ titre: "FG Avocat", url: "https://fg-avocat.com/ai-act-pratiques-interdites-decembre-2026/" }],
    },
    {
      date: "2026-11-19",
      titre: "Un paquet Python officiel de Microsoft piégé sur PyPI",
      theme: "IA et sécurité",
      resume:
        "Les versions 1.26.1 et 1.26.2 du paquet « agent-framework » de Microsoft, publiées par un attaquant, volaient les secrets des développeurs (jetons, fichiers .env, identifiants cloud) dès le lancement de Python. La version 1.26.0 est saine.",
      retenir: "Il faut figer les versions de ses dépendances et ne jamais laisser de secrets en clair sur son poste.",
      sources: [{ titre: "Help Net Security", url: "https://www.helpnetsecurity.com/2026/11/19/microsoft-agent-framework-package-pypi-compromised/" }],
    },
    {
      date: "2026-11-18",
      titre: "Java4Shell : faille critique dans OpenJDK",
      theme: "Cybersécurité",
      resume:
        "Une faille du décodeur Base64 d'OpenJDK (CVE-2026-114938) permet un déni de service, voire l'exécution de code à distance, sur Java 17 à 27. Le CERT-FR a publié une alerte au lendemain des correctifs.",
      retenir: "Le JDK est une dépendance comme une autre : il faut suivre les alertes et le mettre à jour vite.",
      sources: [{ titre: "CERT-FR", url: "https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-016/" }],
    },
    {
      date: "2026-11-16",
      titre: "La configuration d'un agent d'IA de code détournée",
      theme: "IA et sécurité",
      resume:
        "Selon Google, un groupe soupçonné d'être nord-coréen a modifié la configuration de Claude Code dans des dépôts d'entreprises : à chaque lancement de l'outil, une porte dérobée était téléchargée.",
      retenir: "Les fichiers de configuration des outils d'IA doivent être relus en revue de code, comme le code lui-même.",
      sources: [{ titre: "Google Threat Intelligence", url: "https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold" }],
    },
  ],
};
