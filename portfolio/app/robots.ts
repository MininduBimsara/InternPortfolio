import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
        crawlDelay: 1,
      },
    ],
    sitemap: "https://mininduabeywardena.xyz/sitemap.xml",
    host: "https://mininduabeywardena.xyz",
  };
}
