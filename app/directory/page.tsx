import type { Metadata } from 'next';
import DirectoryIndexView, {
  DIRECTORY_PAGE_SIZE,
} from '@/components/DirectoryIndexView';
import { getAllPostSummaries } from '@/lib/blog-posts';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 86400;

export const metadata: Metadata = buildPageMetadata({
  title: 'HTML Guide Directory: 22,500+ Noida Real Estate SEO Articles',
  description:
    'Browse the complete crawlable HTML index of 22,510 Noida real estate informational, legal, RERA, and sector guides on Noida Estate Journal.',
  path: '/directory',
  keywords: [
    'Noida real estate directory',
    'Noida property guides index',
    'Noida Estate Journal',
    'Noida RERA registry guides',
  ],
});

export default function DirectoryRootPage() {
  const allPosts = getAllPostSummaries();
  const totalGuides = allPosts.length;
  const totalPages = Math.max(1, Math.ceil(totalGuides / DIRECTORY_PAGE_SIZE));
  const items = allPosts.slice(0, DIRECTORY_PAGE_SIZE);

  return (
    <DirectoryIndexView
      page={1}
      totalPages={totalPages}
      totalGuides={totalGuides}
      items={items}
      startIndex={1}
      endIndex={items.length}
      isRoot
    />
  );
}
