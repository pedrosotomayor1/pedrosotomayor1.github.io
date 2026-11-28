export const bio = [
  "I am a Research Fellow (Pre-Doc) at Stanford University (GSB). \
  My primary fields are Market Design and Industrial Organization.",
  "I obtained a M.Sc. in Applied Economics from <a href='https://uchile.cl/' target='_blank'>Universidad de Chile</a>, and a B.Sc. in Engineering from <a href='https://uchile.cl/' target='_blank'>Universidad de Chile</a> together with a M.Sc. in Engineering from <a href='https://www.centralesupelec.fr/' target='_blank'>CentraleSupelec, Universite Paris-Saclay</a>.",
  "You can contact me at psotomayor@stanford.edu.",
];

// News: date and details only (e.g. paper accepted, award, etc.)
export const news = [
];

// Events: date, title, link (optional), and details (workshops, conferences, etc.)
export const events = [
];


// Publications: category, authors, year, title, status, description, links, tags. Optional pdf: file the title links to. Optional citation: { heading, refs, bibtex }.
export const publications = [
  {
    category: "Working Papers",
    authors: ["Juan F. Escobar", "Pedro A. Sotomayor"],
    year: "2026",
    title: "Resource allocation with privately known externalities",
    pdf: "./paper_arxiv_final_version.pdf",
    status: "Working Paper",
    description:
      "We study how to allocate scarce resources such as GPU computing power when both private values and social externalities are privately known. The paper characterizes the welfare-maximizing mechanism, shows why first-best is unattainable, and proves that an optimal price-based rule acts as a generalized Pigouvian subsidy. We show that the optimal design necessitates a participation distortion where low social-value agents are allowed to acquire the resource. ",
    links: [],
    tags: ["Mechanism design", "Externalities", "Allocation Mechanisms"],
  },
  {
    category: "Working Papers",
    authors: ["Thomas Raffinot", "Pedro A. Sotomayor"],
    year: "2026",
    title: "A Regime Macro-Based Asset Allocation with an Interpretable ML Model",
    status: "Work in Progress",
    description:
      "This paper develops a framework for Regime macro-based investment and GDP-targeting decisions using an interpretable machine learning model 'Fast Rule-Fit Algorithm' developed by us. We show that strategies guided by the detected macroeconomic regimes deliver statistically significant improvements in risk-adjusted returns relative to buy-and-hold.",
    links: [],
    tags: ["Macroeconomics", "Market Finance", "Interpretable Machine Learning", "Asset Allocation"],
  },
];

// Research experience: institution, date, title, and bullet points.
export const researchExperience = [
  {
    institution: "Stanford University (GSB)",
    date: "Jul. 2025 - Present",
    title: "Research Fellow (Pre-Doc)",
    details: [
      "Faculty Mentor: Professor Claudia Allende Santa Cruz.",
    ],
  },
  {
    institution: "Universidad de Chile (MIPP)",
    date: "Aug. 2024 - Present",
    title: "Research Assistant",
    details: [
      "Research Assistant to Professor Juan Escobar (Mechanism Design, Game Theory).",
      "Research Assistant to Professor Alejandro Corvalan (Political Economy).",
      "Research Assistant to Professor Marcela Valenzuela (Financial Economics).",
    ],
  },
  {
    institution: "MICS LAB, Universite Paris-Saclay",
    date: "Oct. 2020 - Jul. 2022",
    title: "Research Project on Microstructure of Financial Markets",
    details: [],
  },
];

// Teaching: title (class name), date, text (description)
export const teaching = [
  {
    title: "Graduate Microeconomics - Teaching Assistant",
    date: "Spring 2024/2025, Spring 2025/2026",
    text: "<strong>Graduate</strong> course at <strong>Universidad de Chile</strong>. \
    Teaching assistant to Professor Juan Escobar.",
  },
  {
    title: "Graduate Econometrics - Teaching Assistant",
    date: "Spring 2024/2025",
    text: "<strong>Graduate</strong> course at <strong>Universidad de Chile</strong>. \
    Teaching assistant to Professor Alejandro Corvalan.",
  },
  {
    title: "Graduate Macroeconomics - Teaching Assistant",
    date: "Spring 2023/2024, Fall 2024/2025",
    text: "<strong>Graduate</strong> course at <strong>Universidad de Chile</strong>. \
    Teaching assistant to Professors J. Ledezma and C. Lizama.",
  },
  {
    title: "Economics for MBA Students - Teaching Assistant",
    date: "Spring 2024/2025",
    text: "<strong>MBA</strong> course at <strong>Universidad de Chile</strong>. \
    Teaching assistant to Professor Juan Escobar.",
  },
  {
    title: "Game Theory - Teaching Assistant",
    date: "Fall 2024/2025",
    text: "<strong>Graduate</strong> course at <strong>Universidad de Chile</strong>. \
    Teaching assistant to Professor Juan Escobar.",
  },
  {
    title: "Macroeconomics - Teaching Assistant",
    date: "Fall 2023/2024",
    text: "<strong>Undergraduate</strong> course at <strong>Universidad de Chile</strong>. \
    Teaching assistant to Professor Raphael Bergoeing.",
  },
  {
    title: "Economics - Teaching Assistant",
    date: "Fall 2023/2024",
    text: "<strong>Undergraduate</strong> course at <strong>Universidad de Chile</strong>. \
    Teaching assistant to Professor Juan Escobar.",
  },
];
