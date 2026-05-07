import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";

export default function Blog() {
  return (
    <section id="blog" className="pt-56 pb-24 bg-section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Blog & Insights
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-text-dark leading-tight">
            Latest from <span className="text-primary">M-Swastha</span>
          </h2>
          <p className="mt-6 text-lg text-text-muted leading-relaxed">
            Stay informed with our latest articles on healthcare, wellness,
            and insurance technology.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.slice(0, 3).map((post) => (
            <article
              key={post.title}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-transparent hover:border-primary/10 transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-accent/20 via-accent/10 to-primary/10 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-semibold text-accent/60 bg-white/80 px-4 py-2 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-sm text-text-muted mb-3">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {post.date}
                  </span>
                  <span className="w-1 h-1 bg-text-muted rounded-full" />
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-lg font-bold text-text-dark mb-3 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-text-muted text-[15px] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  Read Article
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-primary/20 text-primary font-semibold text-base hover:bg-primary hover:text-white transition-all duration-200"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
