// src/data/projects.ts
import { Project } from "@/Components/InteractiveProjectShowcase";

export const projectData: Project[] = [
  {
    id: 1,
    title: "EventLanka",
    category: "Full Stack MERN Platform",
    year: "2025",
    image: "/EventLanka.png",
    description:
      "A responsive event creation and ticket booking platform for Sri Lanka. Features include a user portal, organizer dashboard, admin panel, QR e-ticketing, and secure payments. Deployed on Azure and Vercel.",
    techStack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "Redux",
      "JWT",
      "Google OAuth",
      "PayPal API",
    ],
    liveLink: "https://eventlanka.vercel.app",
    repoLink: "https://github.com/MininduBimsara/EventLanka",
  },
  {
    id: 2,
    title: "Haritha Ceylon",
    category: "Microservices Architecture",
    year: "2025",
    image: "/HarithaCeylon.png",
    description:
      "An eco-conscious MERN platform built on a fully containerized microservices architecture with JWT authentication, PayPal payments, and RabbitMQ messaging. Deployed via Docker Hub and Vercel.",
    techStack: [
      "Microservices",
      "MongoDB",
      "Express.js",
      "React (TypeScript)",
      "Node.js",
      "Tailwind CSS",
      "Redux",
      "Framer Motion",
      "JWT",
      "PayPal API",
      "RabbitMQ",
      "Docker",
    ],
    repoLink: "https://linktr.ee/minindubim",
  },
  {
    id: 3,
    title: "FuelWiseLK",
    category: "Java Full Stack Application",
    year: "2025",
    image: "/Home_Page.png",
    description:
      "A fuel quota system for vehicle owners and station operators in Sri Lanka, built with RESTful APIs, JWT authentication, and Twilio/Mailgun integration for notifications.",
    techStack: [
      "Spring Boot",
      "Java",
      "JPA",
      "MySQL",
      "React",
      "Tailwind CSS",
      "REST API",
    ],
    repoLink: "https://github.com/MininduBimsara/FuelWiseLK.git",
  },
  {
    id: 4,
    title: "SwiftConnect",
    category: "Courier Management Platform",
    year: "2024",
    image: "/swiftconnect.png",
    description:
      "A courier management platform featuring package tracking, rate calculation, and real-time logistics. Includes web-based admin tools with full CRUD features.",
    techStack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
    repoLink: "https://github.com/MininduBimsara/SwiftConnect.git",
  },
  {
    id: 5,
    title: "MRV System",
    category: "Environmental Data Management",
    year: "2026",
    image: "/mrv.png", // Ensure you add this image to your public folder
    description:
      "A government-grade Measurement, Reporting, and Verification system for tracking national GHG emissions. Features multi-sector data collection (Energy, Waste, Agriculture), IPCC-compliant calculations, and multi-language support (English, Sinhala, Tamil).",
    techStack: [
      "Laravel 11",
      "Vue.js 3",
      "Inertia.js",
      "MySQL",
      "Tailwind CSS",
      "PrimeVue",
      "ApexCharts",
      "Leaflet",
      "Docker",
    ],
    repoLink: "https://github.com/MininduBimsara/MRV-System", // Update with your actual repo link
  },
  {
    id: 6,
    title: "Complaint Management System",
    category: "Government Service Platform",
    year: "2026",
    image: "/cms.png", // Ensure this matches your asset name
    description:
      "A specialized citizen service platform for Sri Lankan Grama Niladhari divisions. It enables multi-language complaint submission, real-time status tracking, and GIS-based location mapping for administrative inquiries.",
    techStack: [
      "Laravel 12",
      "Vue.js 3.4",
      "Inertia.js 2.0",
      "Tailwind CSS",
      "Laravel Jetstream",
      "Spatie Permissions",
      "Leaflet & Esri",
      "MySQL",
      "Vite",
    ],
    repoLink: "https://github.com/MininduBimsara/Grama-Complaint-System", // Update with your actual repo link
  },
  {
    id: 7,
    title: "ArcGIS StoryMaps Competition (Frontend + API)",
    category: "Full‑Stack Web Application",
    year: "2026",
    image: "/storymap.png", // Ensure this matches your asset name
    description:
      "A competition management platform built with Next.js 15 and a secure Node/Express API. Features include cookie-based authentication, email verification, and direct integration with the ArcGIS core for StoryMap submissions.",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS 4",
      "Node.js",
      "Express",
      "MongoDB",
      "@arcgis/core",
      "Docker",
    ],
    repoLink: "https://github.com/MininduBimsara/arcgis-storymaps-contest.git", // Update with your actual repo link
  },
  {
    id: 8,
    title: "ConstructPro ERP",
    category: "Microservices ERP Platform · Team of 4",
    year: "2026",
    image: "/constructpro.svg", // Replace with a real screenshot (e.g. /constructpro.png) when available
    description:
      "A group project (SENG 34213, University of Kelaniya): an ERP for construction companies covering the sales-to-delivery workflow, from leads and quotations to projects, tasks, invoicing and payments. A NestJS API gateway fronts domain services with JWT and role-based access, plus signed Cloudinary document uploads, Google Calendar integration, and AI forecasting with a RAG feature. The Next.js dashboard adds a client portal and role-based routing.",
    techStack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "Redux Toolkit",
      "JWT",
      "Google OAuth",
      "Cloudinary",
      "Vercel",
    ],
    repoLink: "https://github.com/ConstructPro-ERP",
  },
];
