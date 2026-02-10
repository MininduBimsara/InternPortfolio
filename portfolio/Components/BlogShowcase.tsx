import {
  ArrowUpRight,
  Calendar,
  Clock,
  PenTool,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import { blogs } from "@/data/blogs";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const BlogShowcase = () => {
  const stats = [
    { icon: PenTool, label: "Articles Published", value: "6" },
    { icon: TrendingUp, label: "Total Reads", value: "120+" },
    { icon: TrendingUp, label: "Followers", value: "25+" },
  ];

  return (
    <section
      id="blog"
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 border-t border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-10 sm:mb-14 md:mb-16 tracking-tight">
          WRITING
        </h2>

        <div className="space-y-6 sm:space-y-10 md:space-y-12">
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            Sharing insights on backend development, database optimization, and
            security fundamentals through hands-on experience.
          </p>

          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-3 mb-10 sm:mb-14 md:mb-16">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between border border-white/10 bg-white/5 px-4 sm:px-6 py-4 text-white/80 transition-colors hover:border-white/20 gap-3 sm:gap-0"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-white/60 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-white/60 font-light">
                      {stat.label}
                    </span>
                  </div>
                  <span className="text-xl sm:text-2xl font-light text-white">
                    {stat.value}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="group overflow-hidden border border-white/10 bg-black transition-colors hover:border-white/30 flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                    loading={blog.id <= 3 ? "eager" : "lazy"}
                    quality={80}
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-3 text-xs text-white/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />{" "}
                      {formatDate(blog.publishDate)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" /> {blog.readTime}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-light text-white tracking-tight leading-tight">
                    {blog.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-white/50">
                    {blog.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60 font-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={blog.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white pt-2 mt-auto"
                  >
                    <span className="tracking-wide">READ ARTICLE</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogShowcase;
