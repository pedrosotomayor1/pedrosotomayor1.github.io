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


// Your name as it appears in the authors lists; it is left out of the "with ..." line.
export const me = "Pedro A. Sotomayor";

// Publications: category, authors, year, title, status, description, links, tags.
// Optional: pdf (file the title and the PDF link open), image (thumbnail on the left),
// abstract (text behind the Abstract button; falls back to description), citation: { heading, refs, bibtex }.
export const publications = [
  {
    category: "Working Papers",
    authors: ["Juan F. Escobar", "Pedro A. Sotomayor"],
    year: "2026",
    title: "Resource allocation with privately known externalities",
    pdf: "./paper_arxiv_final_version.pdf",
    image: "./Ressource_paper_fig.png",
    abstract:
      "This paper examines the optimal allocation of resources, such as GPU computing power, when both individual benefits and social externalities are private information of each agent. We develop a mechanism design model where these two values are interdependent and show that first-best welfare is unattainable. We characterize the welfare-maximizing mechanism and prove that a simple price-based system is optimal. This price acts as a generalized Pigouvian subsidy calibrated to the expected externality of the marginal participant. Crucially, we show that the optimal design necessitates a participation distortion where low social-value agents are allowed to acquire the resource. Our findings provide practical insights for critical allocation problems involving private externalities, such as the allocation of GPU clusters by institutions like the NAIRR or the public distribution of vaccines.",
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
    image: "./Market_detection_fig.png",
    status: "Work in Progress",
    description:
      "This paper develops a framework for Regime macro-based investment and GDP-targeting decisions using an interpretable machine learning model 'Fast Rule-Fit Algorithm' developed by us. We show that strategies guided by the detected macroeconomic regimes deliver statistically significant improvements in risk-adjusted returns relative to buy-and-hold.",
    links: [],
    tags: ["Macroeconomics", "Market Finance", "Interpretable Machine Learning", "Asset Allocation"],
  },
];

// Research experience: date, title, institution (bold line), description (paragraph), optional items (numbered list).
export const researchExperience = [
  {
    date: "Jul. 2025 - Present",
    title: "Research Fellow (Pre-Doc)",
    institution: "Stanford University, Graduate School of Business",
    description: "Faculty Mentor: Professor Claudia Allende Santa Cruz. I work on two teams:",
    items: [
      "A paper measuring the Value of Data in Decision-Making with Claudia Allende (Stanford GSB), Nikhil Agarwal (MIT), Mert Demirer (MIT), and Tobias Salz (MIT).",
      "A paper in Labor Industrial Organization with Claudia Allende (Stanford GSB), Nina Roussille (MIT), and Sofía Valdivia (Duke).",
    ],
  },
  {
    date: "Aug. 2024 - Dec. 2025",
    title: "Research Assistant",
    institution: "Juan Escobar, Universidad de Chile (MIPP)",
    description:
      "Mechanism design project that asks how to allocate housing when budget constraints prevent agents from revealing their valuations.",
  },
  {
    date: "Aug. 2024 - Dec. 2025",
    title: "Research Assistant",
    institution: "Alejandro Corvalán, Universidad de Chile (MIPP)",
    description:
      "RA in a Political Economy paper that studies the historical composition of the United States and Chilean congresses.",
  },
  {
    date: "Dec. 2023 - Jun. 2024",
    title: "Economist Intern",
    institution: "Central Bank of Chile, International Analysis Unit of the Monetary Policy Division",
    description: "Worked on the development of a Financial Markets Indicator using NLP.",
  },
  {
    date: "Oct. 2020 - Jul. 2022",
    title: "Research Project on Microstructure of Financial Markets",
    institution: "MICS LAB, Universite Paris-Saclay",
  },
];

// Teaching intro: the sentence shown above the table.
export const teachingIntro =
  "I have worked as a Teaching Assistant at Universidad de Chile in the following courses:";

// Teaching: course, professor (shown as "Teaching Assistant for ..."), terms. level is kept for reference and not shown.
export const teaching = [
  {
    course: "Graduate Microeconomics",
    level: "Graduate",
    professor: "Professor Juan Escobar",
    terms: "Spring 2024/2025, Spring 2025/2026",
  },
  {
    course: "Graduate Econometrics",
    level: "Graduate",
    professor: "Professor Alejandro Corvalán",
    terms: "Spring 2024/2025",
  },
  {
    course: "Graduate Macroeconomics",
    level: "Graduate",
    professor: "Professor Javier Ledezma and Professor Carlos Lizama",
    terms: "Spring 2023/2024, Fall 2024/2025",
  },
  {
    course: "Economics for MBA Students",
    level: "MBA",
    professor: "Professor Juan Escobar",
    terms: "Spring 2024/2025",
  },
  {
    course: "Game Theory",
    level: "Graduate",
    professor: "Professor Juan Escobar",
    terms: "Fall 2024/2025",
  },
  {
    course: "Macroeconomics",
    level: "Undergraduate",
    professor: "Professor Raphael Bergoeing",
    terms: "Fall 2023/2024",
  },
  {
    course: "Economics",
    level: "Undergraduate",
    professor: "Professor Juan Escobar",
    terms: "Fall 2023/2024",
  },
];
