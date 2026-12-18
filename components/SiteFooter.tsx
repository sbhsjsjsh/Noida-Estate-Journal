import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { BLOG_POSTS } from '@/lib/blog-posts';

export default function SiteFooter() {
  const recentPosts = BLOG_POSTS.slice(0, 4);

  return (
    <footer className="border-t border-[#E5E5E2] bg-[#F7F7F5] text-[#111315] mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5E5E2]">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-serif text-xl font-semibold tracking-tight text-[#111315]"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#525860] max-w-md">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#646B73]">
              {SITE_CONFIG.officeAddress}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#111315] mb-3">
              Publication
            </h2>
            <ul className="space-y-2.5 text-sm text-[#525860]">
              <li>
                <Link href="/blog" className="hover:text-[#14532D] transition-colors">
                  All SEO Guides (22,510)
                </Link>
              </li>
              <li>
                <Link
                  href="/directory"
                  prefetch={false}
                  className="hover:text-[#14532D] transition-colors"
                >
                  HTML Guide Index
                </Link>
              </li>
              <li>
                <Link href="/sectors" className="hover:text-[#14532D] transition-colors">
                  Noida Sectors Directory
                </Link>
              </li>
              <li>
                <Link href="/market-rates" className="hover:text-[#14532D] transition-colors">
                  2026 Property Rates
                </Link>
              </li>
              <li>
                <Link href="/enquiry" className="hover:text-[#14532D] transition-colors">
                  Buyer Enquiry Desk
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#14532D] transition-colors">
                  Editorial Standards
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#111315] mb-3">
              Latest Noida Guides
            </h2>
            <ul className="space-y-2.5 text-sm text-[#525860]">
              {recentPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    prefetch={false}
                    className="hover:text-[#14532D] transition-colors line-clamp-1"
                  >
                    {post.metaTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#646B73]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. {SITE_CONFIG.reraNotice}
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/directory"
              prefetch={false}
              className="hover:text-[#111315] transition-colors whitespace-nowrap"
            >
              HTML Directory
            </Link>
            <span aria-hidden="true">·</span>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111315] transition-colors whitespace-nowrap"
            >
              XML Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111315] transition-colors whitespace-nowrap"
            >
              robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
