import React from "react";
import Image from "next/image";
import * as simpleIcons from "simple-icons";
import { type SimpleIcon } from "simple-icons";
import { FaJava } from "react-icons/fa";

const iconMap: Record<string, keyof typeof simpleIcons> = {
  JavaScript: "siJavascript",
  TypeScript: "siTypescript",
  React: "siReact",
  "Node.js": "siNodedotjs",
  "Express.js": "siExpress",
  "Spring Boot": "siSpringboot",
  "Tailwind CSS": "siTailwindcss",
  MongoDB: "siMongodb",
  MySQL: "siMysql",
  Docker: "siDocker",
  Git: "siGit",
  Figma: "siFigma",
  PHP: "siPhp",
  HTML5: "siHtml5",
  Redux: "siRedux",
  Nextjs: "siNextdotjs",
  Framer: "siFramer",
  Laravel: "siLaravel",
  RabbitMQ: "siRabbitmq",
  PayPal: "siPaypal",
  Nestjs: "siNestjs",
  Vuejs: "siVuedotjs",
  Postman: "siPostman",
  Supabase: "siSupabase",
  Vercel: "siVercel",
  GitHub: "siGithub",
  C: "siC",
  Python: "siPython",
  Bootstrap: "siBootstrap",
  PostgreSQL: "siPostgresql",
  Bitbucket: "siBitbucket",
  Jira: "siJira",
  ArcGIS: "siArcgis",
  FastAPI: "siFastapi",
  LangChain: "siLangchain",
  LangGraph: "siLanggraph",
  TensorFlow: "siTensorflow",
  Gemini: "siGooglegemini",
  "Alibaba Cloud": "siAlibabacloud",
};

interface TechIconProps {
  name: string;
  className?: string;
}

const TechIcon = ({ name, className = "" }: TechIconProps) => {
  if (name === "Java") {
    return (
      <Image
        src="/icons/java.svg"
        alt="Java"
        width={48}
        height={48}
        className={className}
        style={{ filter: "brightness(0)" }}
      />
    );
  }

  if (name === "AWS") {
    return (
      <Image
        src="/icons/aws.svg"
        alt="AWS"
        width={48}
        height={48}
        style={{ filter: "brightness(0)" }}
        className={className}
      />
    );
  }

  if (name === "Azure") {
    return (
      <Image
        src="/icons/azure.svg"
        style={{ filter: "brightness(0)" }}
        alt="Azure"
        width={48}
        height={48}
        className={className}
      />
    );
  }

  if (name === "CSS3") {
    return (
      <Image
        src="/icons/css.svg"
        style={{ filter: "brightness(0)" }}
        alt="CSS3"
        width={48}
        height={48}
        className={className}
      />
    );
  }

  const iconKey = iconMap[name];
  const icon: SimpleIcon | undefined = iconKey
    ? simpleIcons[iconKey]
    : undefined;

  if (!icon) return null;

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <title>{icon.title}</title>
      <path d={icon.path} />
    </svg>
  );
};

export default TechIcon;
