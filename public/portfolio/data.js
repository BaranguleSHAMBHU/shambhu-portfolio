const projects = [
  {
    "name": "DBVerse",
    "category": "DATABASE ENGINEERING",
    "subtitle": "Version control for databases.",
    "description": "A Git-inspired system for version control, isolation, collaboration and recovery in relational databases.",
    "challenge": "Traditional relational databases do not provide a Git-like workflow for tracking and reversing application-level data changes.",
    "solution": "DBVerse introduces database branching, activity tracking and row-level recovery.",
    "tech": [
      "PostgreSQL",
      "Node.js",
      "React",
      "Docker"
    ],
    "color": "#a78bfa",
    "action": "Execute next operation",
    "url": "https://github.com/BaranguleSHAMBHU/DBVerse",
    "stages": [
      {
        "name": "Delete record",
        "description": "A product record is removed from the database."
      },
      {
        "name": "Restore record",
        "description": "The original record is recovered using rollback."
      }
    ]
  },
  {
    "name": "CloudCart",
    "category": "BACKEND ENGINEERING",
    "subtitle": "Beyond traditional e-commerce.",
    "description": "An event-driven e-commerce project exploring asynchronous processing, caching and backend system design.",
    "challenge": "Order processing and downstream operations can become tightly coupled and difficult to scale.",
    "solution": "Spring Boot services, PostgreSQL, Kafka events and Redis caching form the foundation of the backend.",
    "tech": [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Docker"
    ],
    "color": "#38bdf8",
    "action": "Process next stage",
    "url": "https://github.com/BaranguleSHAMBHU/CloudCart",
    "stages": [
      {
        "name": "REST API",
        "description": "An order request reaches the backend."
      },
      {
        "name": "PostgreSQL",
        "description": "The order is stored in the database."
      },
      {
        "name": "Kafka",
        "description": "An order-created event is published."
      },
      {
        "name": "Consumer",
        "description": "The consumer receives the order event."
      },
      {
        "name": "Notification",
        "description": "A downstream notification is simulated."
      }
    ]
  },
  {
    "name": "Donorly",
    "category": "FULL-STACK ENGINEERING",
    "subtitle": "Technology with a purpose.",
    "description": "A digital platform connecting blood donors and organizations through organized donation opportunities.",
    "challenge": "Donors and organizations need a simpler way to discover and coordinate blood donation camps.",
    "solution": "A unified platform with role-based authentication, camp management and donor dashboards.",
    "tech": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT"
    ],
    "color": "#fb7185",
    "action": "Continue donor journey",
    "url": "https://github.com/BaranguleSHAMBHU/Donorly",
    "stages": [
      {
        "name": "Organization",
        "description": "An organization creates a donation camp."
      },
      {
        "name": "Discovery",
        "description": "A donor discovers an available camp."
      },
      {
        "name": "Participation",
        "description": "The donor participates in the donation process."
      },
      {
        "name": "History",
        "description": "Donation activity is reflected in the dashboard."
      }
    ]
  },
  {
    "name": "Retinal AI",
    "category": "AI ENGINEERING",
    "subtitle": "Intelligence beyond the interface.",
    "description": "An application exploring deep learning for retinal image analysis through a mobile interface and Python backend.",
    "challenge": "Connecting a trained image classification model to an accessible application requires a reliable inference pipeline.",
    "solution": "A React Native application communicates with a FastAPI backend containing a DenseNet model.",
    "tech": [
      "Python",
      "FastAPI",
      "DenseNet169",
      "React Native"
    ],
    "color": "#2dd4bf",
    "action": "Run next inference stage",
    "url": "https://github.com/BaranguleSHAMBHU/Retinal-AI",
    "stages": [
      {
        "name": "Image input",
        "description": "A sample image enters the pipeline."
      },
      {
        "name": "Preprocessing",
        "description": "The input is prepared for the model."
      },
      {
        "name": "DenseNet169",
        "description": "The classification stage is illustrated."
      },
      {
        "name": "API response",
        "description": "The model output is returned to the client."
      }
    ]
  }
];
const courses = [
  [
    "AI-Powered Cloud Engineer",
    "AWS"
  ],
  [
    "Cloud Virtual Internship",
    "AWS Academy"
  ],
  [
    "Java Full Stack",
    ""
  ],
  [
    "AWS Cloud Practitioner Essentials",
    "AWS"
  ],
  [
    "AWS Cloud Practitioner CLF-C02 Preparation",
    "Udemy \u00b7 Stephane Maarek"
  ],
  [
    "Introduction to Cybersecurity",
    "Infosys"
  ],
  [
    "Introduction to Java Programming",
    ""
  ],
  [
    "Introduction to Python Programming",
    ""
  ],
  [
    "Getting Started with Cloud Ops",
    "AWS Educate"
  ],
  [
    "Getting Started with Compute",
    "AWS Educate"
  ],
  [
    "Getting Started with Databases",
    "AWS Educate"
  ],
  [
    "Getting Started with Networking",
    "AWS Educate"
  ],
  [
    "Getting Started with Security",
    "AWS Educate"
  ],
  [
    "Getting Started with Serverless",
    "AWS Educate"
  ],
  [
    "Getting Started with Storage",
    "AWS Educate"
  ],
  [
    "Introduction to Cloud 101",
    "AWS Educate"
  ],
  [
    "Machine Learning Foundations",
    "AWS Educate"
  ]
];