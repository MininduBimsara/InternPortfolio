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
