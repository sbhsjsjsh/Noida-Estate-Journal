import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="font-mono tabular-nums text-xs text-[#14532D]">404</p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#111315]">
        Guide Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#525860] max-w-md mx-auto">
        The Noida real estate page you requested may have moved or does not
        exist yet.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-sm font-medium text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center px-5 py-2.5 min-h-[44px] rounded-md border border-[#D4D6D9] text-sm font-medium text-[#111315] hover:bg-[#F7F7F5] transition-colors"
        >
          Browse All Guides
        </Link>
      </div>
    </div>
  );
}
