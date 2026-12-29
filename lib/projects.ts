// Single source of truth for project cards, case-study pages and structured data.
// Every statement here must be supported by the approved resume, the project repositories or project documentation.

export type ProjectCategory = "Full-Stack" | "AI / ML" | "Systems" | "Embedded" | "Frontend";

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Set false to keep a screenshot off the homepage card (shown on the case study only). */
  onCard?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  categories: ProjectCategory[];
  status: "Completed" | "In Progress" | "Team Project";
  team: boolean;
  context?: string;
  summary: string;
  stack: string[];
  highlights: string[];
  icon: string;
  color: string;
  repo?: string;
  links: { label: string; href: string }[];
  screenshots: Screenshot[];
  caseStudy: {
    problem: string;
    objectives: string[];
    architecture: string[];
    implemented: string[];
    planned?: string[];
    contribution: { heading: string; points: string[] };
    outcome: string[];
  };
}

const GH = "https://github.com/MadhulikaDamodara/";

export const projects: Project[] = [
  {
    slug: "yojantha",
    name: "Yojantha",
    tagline: "AI-powered government scheme discovery",
    categories: ["Full-Stack", "AI / ML"],
    status: "Completed",
    team: true,
    context: "Team project",
    summary: "MERN application that recommends government welfare schemes from a user's profile, with embedding-based semantic search and a Gemini-powered assistant.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Google Gemini API", "Text Embeddings"],
    highlights: ["Embedding-based semantic scheme discovery", "Gemini-powered chatbot", "Authentication, scheme browsing and application tracking"],
    icon: "🏛️",
    color: "#0ea5e9",
    repo: `${GH}Yojanta`,
    links: [
      { label: "Presentation", href: "https://drive.google.com/file/d/1UORIxxz0ZEQlGKbWWkWrDGi7IOFPv0UQ/preview" },
      { label: "Report", href: "https://drive.google.com/file/d/1aWKZWH0r3NTXhHccdMBMurfR7oY6laIY/preview" },
    ],
    screenshots: [
      { src: "/projects/yojantha/home.png", alt: "Yojantha sign-in page with the headline 'Your schemes. Your rights. Simplified.'", caption: "Landing and sign-in screen", width: 652, height: 401 },
      { src: "/projects/yojantha/schemes.png", alt: "Yojantha scheme finder form asking for profile details such as age, state, income and category", caption: "Profile-based scheme finder", width: 645, height: 730 },
      { src: "/projects/yojantha/scheme-details.png", alt: "Yojantha scheme details view", caption: "Scheme details view", width: 674, height: 565 },
      { src: "/projects/yojantha/chatbot.png", alt: "Yojantha AI assistant chat panel with suggested questions about schemes", caption: "Gemini-powered scheme assistant", width: 472, height: 564 },
    ],
    caseStudy: {
      problem: "Finding the government schemes a person is actually eligible for means searching many sources and matching detailed eligibility criteria. Yojantha brings discovery, eligibility guidance and tracking into one application.",
      objectives: [
        "Recommend schemes based on a user's profile.",
        "Let users search for schemes by meaning, not only by exact keywords.",
        "Answer scheme questions conversationally and help users track schemes they are interested in or have applied for.",
      ],
      architecture: [
        "React (Vite) frontend with pages for the dashboard, scheme finder, recommendations, saved schemes, profile and a chatbot panel.",
        "Express.js REST API with separate route modules for authentication, profiles, schemes, applications, chat and AI features.",
        "MongoDB (Mongoose) for users, schemes and one-time passwords.",
        "Google Gemini API: scripts generate scheme embeddings, and cosine similarity matches queries and profiles to schemes; the chat route uses Gemini for conversational answers.",
      ],
      implemented: [
        "Personalised scheme recommendations",
        "Semantic scheme discovery using text embeddings",
        "Gemini-powered chatbot",
        "User authentication",
        "Scheme browsing and details",
        "Application tracking (interested and applied schemes)",
      ],
      planned: ["Multilingual support (documented as future scope)"],
      contribution: {
        heading: "Team contribution",
        points: [
          "Jointly developed by Damodara Lakshmi Madhulika and Dokuparthi Shravista.",
          "The project documentation does not assign individual modules, so the features above are credited to the team.",
        ],
      },
      outcome: [
        "Completed team project with a public repository that includes API documentation, architecture and UML diagrams, a Postman collection and a CI workflow.",
      ],
    },
  },
  {
    slug: "smartretailmanager",
    name: "SmartRetailManager",
    tagline: "Full-stack retail management platform",
    categories: ["Full-Stack"],
    status: "Completed",
    team: false,
    summary: "Role-based platform for sellers, store buyers and customers covering POS billing, inventory, B2B sourcing, supplier ledgers and expiry alerts.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "PWA"],
    highlights: ["17 role-specific modules · 27 REST API endpoints", "Supplier ledgers and 30-day expiry alerts", "Installable PWA with offline storage"],
    icon: "🏪",
    color: "#f59e0b",
    repo: `${GH}Retail-Manager`,
    links: [],
    screenshots: [
      { src: "/projects/smartretailmanager/sign-in.jpg", alt: "SmartRetailManager sign-in screen with email and password fields", caption: "Sign-in screen, captured from the client running locally (frontend only, no backend data)", width: 1280, height: 800, onCard: false },
    ],
    caseStudy: {
      problem: "A small retail business has to manage billing, stock, supplier payments and expiring products together. SmartRetailManager brings these workflows into one role-based application.",
      objectives: [
        "Give sellers, store buyers and customers their own dashboards and permissions.",
        "Track inventory, restocking, shrinkage and expiring stock for each store.",
        "Support B2B sourcing between stores and suppliers, with ledgers for dues and payments.",
      ],
      architecture: [
        "React 19 client built with Vite, configured as an installable Progressive Web App with IndexedDB offline storage.",
        "Role-based routing with a protected-route component and an authentication context.",
        "Express 5 REST API with separate route groups for authentication, sellers, buyers (stores) and customers, secured by JWT and bcrypt.",
        "MongoDB with Mongoose models for products, shop inventory, orders, invoices, inventory logs, restock requests, shrinkage, sourcing requests and bids, supplier ledgers and notifications.",
      ],
      implemented: [
        "17 role-specific modules and 27 REST API endpoints",
        "POS billing, inventory, restocking and shrinkage tracking",
        "B2B sourcing and bidding, and order tracking",
        "Supplier ledgers for dues and payments",
        "Expiry alerts for stock expiring within 30 days",
        "Discount and local-offer pricing",
        "Installable PWA with offline storage",
      ],
      contribution: {
        heading: "Individual project",
        points: ["Designed and developed the client, the REST API and the data model."],
      },
      outcome: ["Completed; source code is public on GitHub."],
    },
  },
  {
    slug: "nutrismart",
    name: "NutriSmart",
    tagline: "Nutrition & recipe recommendation platform",
    categories: ["Full-Stack"],
    status: "In Progress",
    team: false,
    summary: "Spring Boot and React platform with ingredient-based recipe search, nutritional analysis and health-condition-based filtering.",
    stack: ["Java", "Spring Boot", "MySQL", "React", "JWT"],
    highlights: ["Ingredient-based recipe search", "Nutritional analysis across 150+ recipes", "Diabetes, hypertension and PCOS filtering"],
    icon: "🍎",
    color: "#10b981",
    repo: `${GH}NutriSmart`,
    links: [],
    screenshots: [],
    caseStudy: {
      problem: "People managing conditions such as diabetes, hypertension or PCOS need recipes that suit their health needs and the ingredients they already have.",
      objectives: [
        "Search recipes by available ingredients.",
        "Show nutritional information for each recipe.",
        "Filter recipes by health condition.",
      ],
      architecture: [
        "React 18 single-page app built with Vite and styled with Tailwind CSS.",
        "Spring Boot REST API with Spring Security and JWT-based authentication.",
        "MySQL accessed through Spring Data JPA.",
      ],
      implemented: [
        "Ingredient-based recipe search",
        "Nutritional analysis across 150+ recipes",
        "Health-condition-based recipe filtering (e.g., diabetes, hypertension, PCOS)",
      ],
      planned: ["Computer-vision ingredient recognition", "Conversational nutrition chatbot"],
      contribution: { heading: "Individual project", points: ["Ongoing individual project."] },
      outcome: ["In progress. The AI features listed above are planned, not implemented."],
    },
  },
  {
    slug: "dynamic-task-scheduler",
    name: "Dynamic Task Scheduler",
    tagline: "C++ productivity system · first-author research paper",
    categories: ["Systems"],
    status: "Completed",
    team: false,
    context: "ICCSCM 2026 · First Author",
    summary: "Console-based C++ task scheduler with subtasks, dependencies, recurring tasks, reminders, undo and per-user persistence. It is the subject of a first-author paper accepted at ICCSCM 2026.",
    stack: ["C++", "STL", "File I/O"],
    highlights: ["Subtasks, dependencies and recurring tasks", "Undo, search and filter, reward points", "First-author paper accepted at ICCSCM 2026"],
    icon: "📋",
    color: "#8b5cf6",
    repo: `${GH}CPP_Project`,
    links: [
      { label: "Acceptance letter", href: "https://drive.google.com/file/d/1tryQXZF4ZvXj7tIwjYJj4yeERfxnwWon/preview" },
    ],
    screenshots: [],
    caseStudy: {
      problem: "Simple to-do lists don't model how real tasks relate to each other: subtasks, dependencies, recurring work and deadlines.",
      objectives: [
        "Model hierarchical tasks with subtasks and dependencies.",
        "Remind users about upcoming deadlines.",
        "Keep each user's tasks saved between sessions.",
      ],
      architecture: [
        "Single C++ console application built on STL containers (vectors, stacks, queues and maps).",
        "A stack-based undo history for edit and delete operations.",
        "File I/O for per-user persistent storage behind a login and signup flow.",
        "Windows API pop-up reminders for tasks due within 24 hours or 1 hour.",
      ],
      implemented: [
        "Task creation with title, description, category, deadline and priority",
        "Subtasks and task dependencies",
        "Recurring tasks (daily or weekly)",
        "Deadline reminders",
        "Edit, delete and undo",
        "Search and filter",
        "Reward points and a progress summary",
        "Login and signup with user-specific saved data",
      ],
      contribution: {
        heading: "Authorship",
        points: ["First author of the research paper on this system, accepted at the International Conference on Computing, Science and Communications Management (ICCSCM 2026)."],
      },
      outcome: ["Research paper accepted at ICCSCM 2026. Publication pending."],
    },
  },
  {
    slug: "agrifield",
    name: "AgriField",
    tagline: "Smart agriculture platform · Smart India Hackathon",
    categories: ["Full-Stack", "AI / ML"],
    status: "Team Project",
    team: true,
    context: "Smart India Hackathon team project",
    summary: "Hackathon team project for farmers, investors and administrators. Individually built the web interface pages and an Express.js chatbot endpoint using the OpenAI API.",
    stack: ["HTML", "CSS", "JavaScript", "Express.js", "OpenAI API"],
    highlights: ["Individual: web interface pages", "Individual: Express.js chatbot endpoint (OpenAI API)", "Team: eight proposed modules"],
    icon: "🌾",
    color: "#22a06b",
    repo: `${GH}AgriField`,
    links: [{ label: "Presentation", href: "https://drive.google.com/file/d/1B-PVnOeGbTpZ5bjwWzFRm61YEGJehRlK/preview" }],
    screenshots: [
      { src: "/projects/agrifield/portal.jpg", alt: "AgriField portal front page with login and sign-up options over a farm field background", caption: "Portal front page, rendered from the project's HTML", width: 1280, height: 800 },
    ],
    caseStudy: {
      problem: "Farmers need timely, reliable advice and simple access to agricultural products. The team proposed a platform connecting farmers, investors and administrators.",
      objectives: [
        "Propose a role-based platform for farmers, investors and administrators.",
        "Provide a web interface for browsing products and managing a profile.",
        "Offer an AI chatbot for farming questions.",
      ],
      architecture: [
        "Static HTML, CSS and JavaScript pages: front page, registration, profile, cart and checkout.",
        "A small Express.js server exposing a /chat endpoint that forwards questions to the OpenAI Chat Completions API.",
      ],
      implemented: [
        "Web interface pages: front page, registration, profile, cart and checkout",
        "Express.js chatbot endpoint using the OpenAI Chat Completions API",
      ],
      planned: ["Team-proposed modules: crop recommendation, disease prediction, AI chatbot, price prediction and a marketplace, with role-based access for farmers, investors and administrators"],
      contribution: {
        heading: "Individual vs team",
        points: [
          "Individual (implemented): the web interface pages and the Express.js chatbot endpoint.",
          "Team (proposed): the eight-module platform design presented at the Smart India Hackathon.",
        ],
      },
      outcome: ["Smart India Hackathon participation as part of Team AgriField."],
    },
  },
  {
    slug: "smart-plant-monitoring",
    name: "Smart Plant Monitoring System",
    tagline: "Arduino-based plant monitoring · R&D project",
    categories: ["Embedded"],
    status: "Team Project",
    team: true,
    context: "R&D Project and DCCST Course-End Project (CEP)",
    summary: "Arduino system that reads soil moisture, temperature and humidity, shows live readings on an OLED display, and alerts with LEDs and a buzzer when the soil gets too dry.",
    stack: ["Arduino Uno", "C/C++", "DHT11", "Soil-Moisture Sensor", "OLED (I²C)"],
    highlights: ["Live soil, temperature and humidity readings", "OLED display over I²C", "LED and buzzer alerts at a dryness threshold"],
    icon: "🌱",
    color: "#16a34a",
    links: [],
    screenshots: [
      { src: "/projects/smart-plant-monitoring/block-diagram.png", alt: "Block diagram: DHT11 and soil moisture sensors feed an Arduino Uno, which drives an OLED display, LEDs and a buzzer", caption: "System block diagram (from the project report)", width: 860, height: 440 },
    ],
    caseStudy: {
      problem: "Plants can dry out before anyone notices. The system monitors soil and environment conditions and alerts when watering is needed.",
      objectives: [
        "Continuously measure soil moisture, temperature and humidity.",
        "Display readings locally without needing a computer.",
        "Raise visual and audible alerts when the soil is too dry.",
      ],
      architecture: [
        "Sensors: a soil-moisture sensor on an analog input and a DHT11 temperature and humidity sensor on a digital pin.",
        "Controller: an Arduino Uno programmed in C/C++ that reads the sensors every two seconds.",
        "Outputs: a 128×64 SSD1306 OLED display over I²C, green and red LEDs, and a piezo buzzer.",
        "A moisture threshold decides between the normal state (green LED) and the alert state (red LED and buzzer). Readings are also logged to the serial monitor.",
      ],
      implemented: [
        "Soil-moisture, temperature and humidity sensing",
        "Live readings on an OLED display",
        "LED and buzzer alerts when soil moisture crosses a dryness threshold",
        "Serial-monitor logging",
      ],
      contribution: {
        heading: "Team project",
        points: [
          "Built by a team of three students under faculty guidance at CBIT.",
          "Individual responsibilities are not documented, so the work is credited to the team.",
        ],
      },
      outcome: ["Completed as an R&D project and DCCST course-end project, documented in a project report."],
    },
  },
  {
    slug: "visual-learning-platform",
    name: "Visual Learning Platform",
    tagline: "Interactive DSA visualisation",
    categories: ["Frontend"],
    status: "In Progress",
    team: false,
    summary: "React and Vite platform for learning data structures and algorithms through step-by-step simulations, an in-browser code editor and quizzes.",
    stack: ["React", "Vite", "JavaScript"],
    highlights: ["Step-by-step DSA simulations", "In-browser code editor and quizzes", "Progress tracking"],
    icon: "🎓",
    color: "#6366f1",
    repo: `${GH}Visual-Learning-Platform`,
    links: [],
    screenshots: [
      { src: "/projects/visual-learning-platform/dsa-topics.jpg", alt: "Visual Learning Platform DSA page listing topic cards such as Arrays, Strings, Linked Lists and Stack, with level filters", caption: "DSA topic overview, captured from the app running locally", width: 1280, height: 800 },
    ],
    caseStudy: {
      problem: "Students often struggle to picture how algorithms work from static text and diagrams alone.",
      objectives: [
        "Visualise DSA algorithms step by step.",
        "Let learners run code and test their understanding with quizzes.",
        "Track learning progress across topics.",
      ],
      architecture: [
        "React single-page app built with Vite.",
        "Curriculum content kept in data modules (topics and subtopics).",
        "Components for a simulation panel, code editor, quiz and complexity table, plus hooks for running code and tracking progress in the browser.",
      ],
      implemented: [
        "Step-by-step algorithm simulations",
        "In-browser code editor",
        "Quizzes and complexity tables",
        "Progress tracking",
      ],
      planned: ["SQL query visualisation"],
      contribution: { heading: "Individual project", points: ["Ongoing individual project."] },
      outcome: ["In progress (early-stage development)."],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// Screenshots are displayed as WebP (full size on case studies, an 800px-wide version on homepage cards).
// The original PNG/JPG files remain for social previews (og:image), where WebP support is inconsistent.
export const webpOf = (src: string) => src.replace(/\.(png|jpe?g)$/i, ".webp");
export const cardImageOf = (src: string) => src.replace(/\.(png|jpe?g)$/i, "-card.webp");
