export type Blog = {
  id: number;
  title: string;
  publishDate: string;
  readTime: string;
  tags: string[];
  url: string;
  image: string;
  excerpt: string;
};

export const blogs: Blog[] = [
  {
    id: 1,
    title:
      "Building an Image Classification System with Survey123 (End-to-End Guide)",
    publishDate: "2026-03-24",
    readTime: "9 min read",
    tags: [
      "GIS",
      "ArcGIS",
      "Machine Learning",
      "TensorFlow",
      "Edge AI",
      "Survey123",
    ],
    url: "https://medium.com/@minindubim/building-an-image-classification-system-with-survey123-end-to-end-guide",
    image: "/survey123.webp",
    excerpt:
      "A production-ready walkthrough for embedding deep learning image classification into ArcGIS Survey123 — from model training and TFLite conversion to real-time on-device inference in the field.",
  },
  {
    id: 12,
    title: "Software Reengineering: Breathing New Life into Aging Systems",
    publishDate: "2026-04-30",
    readTime: "10 min read",
    tags: [
      "Software Engineering",
      "Legacy Systems",
      "Refactoring",
      "Architecture",
      "AI",
    ],
    url: "https://medium.com/@minindubim/software-reengineering-breathing-new-life-into-aging-systems",
    image: "/Reengineering.webp",
    excerpt:
      "A deep dive into software reengineering — the Horseshoe Model, reverse engineering, modern tooling, and how AI is transforming the way we modernize legacy systems without starting from scratch.",
  },
  {
    id: 11,
    title: "Distributed System Technology Deep Dive: Domain Name System (DNS)",
    publishDate: "2026-03-24",
    readTime: "5 min read",
    tags: [
      "DNS",
      "Distributed Systems",
      "Networking",
      "Computer Science",
      "Backend",
    ],
    url: "https://medium.com/@minindubim/distributed-system-technology-deep-dive-domain-name-system-dns",
    image: "/dns.webp",
    excerpt:
      "A beginner-friendly breakdown of DNS as a hierarchical distributed system — explained through PickMe, Sri Lanka's ride-hailing platform — covering fault tolerance, scalability, and security.",
  },
  {
    id: 10,
    title:
      "Building Secure E-Commerce with WSO2 Asgardeo: A Developer's Journey",
    publishDate: "2025-09-17",
    readTime: "8 min read",
    tags: [
      "WSO2",
      "Asgardeo",
      "OAuth2",
      "OIDC",
      "Spring Boot",
      "Next.js",
      "Authentication",
    ],
    url: "https://medium.com/@minindubim/building-secure-e-commerce-with-wso2-asgardeo-a-developers-journey",
    image: "/asgardeo.png",
    excerpt:
      "How WSO2 Asgardeo was integrated into a full-stack e-commerce platform — covering dual-mode authentication, intelligent token management, and seamless Spring Boot + React OIDC flows.",
  },
  {
    id: 9,
    title: "Building a Production-Ready Secure E-Commerce Platform",
    publishDate: "2025-09-07",
    readTime: "12 min read",
    tags: ["Spring Boot", "Security", "OWASP", "OIDC", "Next.js", "MongoDB"],
    url: "https://medium.com/@minindubim/building-a-production-ready-secure-e-commerce-platform-implementing-owasp-top-10-security-measures",
    image: "/owasp.png",
    excerpt:
      "A real-world implementation guide for NovaMart — covering all OWASP Top 10 vulnerabilities, Asgardeo OIDC authentication, and a dual-auth Spring Boot + Next.js architecture built for production.",
  },
  {
    id: 8,
    title: "Getting Started with Spring Boot",
    publishDate: "2025-04-01",
    readTime: "4 min read",
    tags: ["Java", "Spring Boot", "Backend"],
    url: "https://medium.com/@minindubim/getting-started-with-spring-boot-960be3665fc2",
    image: "/springboot.png",
    excerpt:
      "A quick-start walkthrough for spinning up Spring Boot services, structuring REST APIs, and shipping your first backend feature.",
  },
  {
    id: 2,
    title: "Understanding the MVC Architecture in Web Development",
    publishDate: "2024-12-03",
    readTime: "4 min read",
    tags: ["Full-Stack", "Architecture", "Trends"],
    url: "https://medium.com/@minindubim/understanding-the-mvc-architecture-in-web-development-c704771184d5",
    image: "/MVC.png",
    excerpt:
      "A plain-language breakdown of the MVC pattern, why it still matters, and how to keep controllers lean while views stay clean.",
  },
  {
    id: 3,
    title: "Exploring the World of Software Licensing: An In-Depth Overview",
    publishDate: "2024-06-21",
    readTime: "4 min read",
    tags: ["Software", "Security", "Licensing"],
    url: "https://medium.com/@minindubim/exploring-the-world-of-software-licensing-an-in-depth-overview-e9f412fa664e",
    image: "/Licence.png",
    excerpt:
      "Key licensing models, what they allow, and how to choose the right one to keep your project safe and shareable.",
  },
  {
    id: 4,
    title:
      "MySQL Stored Procedures: A Guide to Increasing Database Performance",
    publishDate: "2024-02-23",
    readTime: "4 min read",
    tags: ["MySQL", "Database", "Performance"],
    url: "https://medium.com/@minindubim/mysql-stored-procedures-a-guide-to-increasing-database-performance-077d0f731c2b",
    image: "/db.png",
    excerpt:
      "When to reach for stored procedures, how to structure them, and pitfalls to avoid when chasing better query times.",
  },
  {
    id: 5,
    title: "Understanding the CIA Triad in Cyber Security",
    publishDate: "2023-09-29",
    readTime: "3 min read",
    tags: ["CIA Triad", "Cybersecurity", "Fundamentals"],
    url: "https://medium.com/@minindubim/understanding-the-cia-triad-in-cyber-security-5e275ac51eef",
    image: "/CIA.png",
    excerpt:
      "The core principles of confidentiality, integrity, and availability explained with practical examples you can apply immediately.",
  },
  {
    id: 6,
    title:
      "Navigating the Database Realm: Unraveling the Roles and Responsibilities",
    publishDate: "2023-12-27",
    readTime: "3 min read",
    tags: ["Data Management", "Career", "DBMS"],
    url: "https://medium.com/@minindubim/navigating-the-database-realm-unraveling-the-roles-and-responsibilities-58fa053db5e3",
    image: "/roles.png",
    excerpt:
      "A tour of the day-to-day work of DBAs and database engineers, plus the skills that keep modern data platforms running.",
  },
  {
    id: 7,
    title: "SEO Strategy Report for a Mobile Shop Website",
    publishDate: "2025-12-29",
    readTime: "4 min read",
    tags: ["SEO", "Strategy", "Ecommerce"],
    url: "https://medium.com/@minindubim/seo-strategy-report-for-a-mobile-shop-website-548dbb9059f8",
    image: "/mobile.webp",
    excerpt: "A Practical Guide to Ranking, Traffic, and Sales Growth",
  },
];
