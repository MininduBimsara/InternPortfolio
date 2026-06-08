import { ArrowUpRight, Calendar, Clock, PenTool, TrendingUp, ChevronRight } from "lucide-react";
import Image from "next/image";
import { blogs } from "@/data/blogs";
import { Bebas_Neue } from "next/font/google";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });

const BlogShowcase = () => {
  const stats = [
    { icon: PenTool, label: "Articles Published", value: "6" },
    { icon: TrendingUp, label: "Total Reads", value: "120+" },
    { icon: TrendingUp, label: "Followers", value: "25+" },
  ];

  const [featured, ...rest] = blogs;

  return (
    <section
      id="blog"
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 border-t border-black/10 bg-[#f8f7f4] relative overflow-hidden"
    >

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 md:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1.5px] bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
              Thoughts & Articles
            </span>
          </div>
          <h2 className={`${bebasNeue.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black`}>
            WRITING
          </h2>
        </div>

        <div className="space-y-10 sm:space-y-14">
          {/* Intro + Stats */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-start">
            <p className="text-sm sm:text-base text-black/60 max-w-md leading-relaxed font-light flex-1">
              Sharing insights on backend development, database optimization, and
              security fundamentals through hands-on experience.
            </p>
            <div className="flex gap-5 sm:gap-8 flex-shrink-0">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex flex-col items-start">
                    <span className={`${bebasNeue.className} text-3xl sm:text-4xl text-black leading-none`}>{stat.value}</span>
                    <div className="flex items-center gap-1 mt-1">
                      <Icon className="h-3 w-3 text-black/35" />
                      <span className="text-[9px] sm:text-[10px] text-black/40 tracking-widest uppercase font-semibold">{stat.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Featured Card ── */}
          {featured && (
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white border border-black/10 hover:border-black/25 hover:shadow-[0_16px_60px_rgba(0,0,0,0.10)] transition-all duration-400 overflow-hidden"
            >
              <div className="grid md:grid-cols-5">
                {/* Image — takes 3 cols */}
                <div className="relative md:col-span-3 aspect-[16/9] md:aspect-auto min-h-[220px] sm:min-h-[280px] overflow-hidden bg-black/5">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                    quality={85}
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                  {/* Featured badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-amber-600 text-white text-[10px] font-bold tracking-widest uppercase">
                    Featured
                  </div>
                </div>

                {/* Content — takes 2 cols */}
                <div className="md:col-span-2 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {featured.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2.5 py-1 bg-[#f0ede8] border border-black/10 text-[10px] text-black/50 tracking-wide uppercase font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-light text-black tracking-tight leading-snug mb-3 group-hover:text-amber-700 transition-colors">
                      {featured.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-black/50 leading-relaxed line-clamp-3">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[10px] text-black/35">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {formatDate(featured.publishDate)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {featured.readTime}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-full border border-black/15 group-hover:bg-amber-600 group-hover:border-amber-600 flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="h-4 w-4 text-black/40 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          )}

          {/* ── Compact List Cards ── */}
          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
            {rest.map((blog, i) => (
              <a
                key={blog.id}
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4 sm:gap-5 bg-white border border-black/8 hover:border-black/20 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden p-4 sm:p-5"
              >
                {/* Thumbnail */}
                <div className="relative w-20 sm:w-24 h-20 sm:h-24 flex-shrink-0 overflow-hidden bg-black/5 rounded-sm">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    loading={i < 2 ? "eager" : "lazy"}
                    quality={75}
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 min-w-0 justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      {blog.tags[0] && (
                        <span className="text-[9px] font-bold tracking-widest uppercase text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                          {blog.tags[0]}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-medium text-black leading-snug line-clamp-2 group-hover:text-amber-700 transition-colors">
                      {blog.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 text-[9px] sm:text-[10px] text-black/35">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-2.5 w-2.5" /> {formatDate(blog.publishDate)}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-2.5 w-2.5" /> {blog.readTime}
                      </span>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-black/25 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all duration-300" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogShowcase;
