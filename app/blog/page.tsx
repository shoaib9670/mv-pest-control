import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { blogPosts } from "@/lib/site";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const metadata = { title: "Blog — M V Pest Control" };

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-primary-100 section-primary">
        <div className="container-page py-10 sm:py-20">
          <SectionHeading
            eyebrow="Tips & Insights"
            title="Pest control knowledge, straight from the field."
            description="Practical advice from technicians who've seen it all — written for Indian homes and offices."
          />
        </div>
      </section>

      <section className="container-page py-12 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="group card overflow-hidden p-0">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-50">
                {/* Using img to keep things dependency-free */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-primary-700 shadow-premium backdrop-blur">
                  {post.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold leading-snug text-primary-900 group-hover:text-primary-700">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-primary-600">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-primary-500">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
                </div>
                <Link
                  href={`/blog#${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 group-hover:gap-2 transition-all"
                >
                  Read article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-primary-200 bg-gradient-to-br from-primary-50 via-white to-accent-50/30 p-6 text-center shadow-premium sm:mt-14 sm:p-12">
          <h3 className="font-display text-2xl font-extrabold text-primary-900">Want monthly pest-prevention tips?</h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-primary-700">
            Quick, practical reminders aligned to seasons. No spam, unsubscribe anytime.
          </p>
          <form className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
            <input
              type="email" required placeholder="you@example.com"
              className="flex-1 rounded-full border border-primary-200 bg-white px-5 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
