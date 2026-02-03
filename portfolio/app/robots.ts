import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/admin/"],
      },
    ],
    sitemap: "https://mininduabeywardena.xyz/sitemap.xml",
    host: "https://mininduabeywardena.xyz",
  };
}
