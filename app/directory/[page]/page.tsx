import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DirectoryIndexView, {
  DIRECTORY_PAGE_SIZE,
} from '@/components/DirectoryIndexView';
import { getAllPostSummaries } from '@/lib/blog-posts';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 86400;
export const dynamicParams = true;

interface DirectoryPageProps {
  params: Promise<{ page: string }>;
}

export async function generateStaticParams() {
  return [{ page: '1' }];
}

function parseDirectoryPage(raw: string, totalPages: number): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > totalPages) {
    return null;
  }
  return parsed;
}

export async function generateMetadata({
  params,
}: DirectoryPageProps): Promise<Metadata> {
  const { page: rawPage } = await params;
  const allPosts = getAllPostSummaries();
  const totalPages = Math.max(
    1,
    Math.ceil(allPosts.length / DIRECTORY_PAGE_SIZE)
  );
  const pageNum = parseDirectoryPage(rawPage, totalPages);

  if (!pageNum) {
    return buildPageMetadata({
      title: 'Directory Page Not Found',
      description:
        'The requested guide directory page could not be found on Noida Estate Journal.',
      path: `/directory/${rawPage}`,
    });
  }

  const start = (pageNum - 1) * DIRECTORY_PAGE_SIZE + 1;
  const end = Math.min(pageNum * DIRECTORY_PAGE_SIZE, allPosts.length);

  return buildPageMetadata({
    title: `Noida Real Estate Guide Directory — Page ${pageNum} of ${totalPages}`,
    description: `Explore Noida real estate informational, legal, and sector guides #${start} to #${end} out of ${allPosts.length.toLocaleString('en-IN')} live articles on Noida Estate Journal.`,
    path: `/directory/${pageNum}`,
    keywords: [
      `Noida property guides page ${pageNum}`,
      'Noida real estate directory',
      'Noida Estate Journal',
    ],
  });
}

export default async function DirectoryPaginatedPage({
  params,
}: DirectoryPageProps) {
  const { page: rawPage } = await params;
  const allPosts = getAllPostSummaries();
  const totalGuides = allPosts.length;
  const totalPages = Math.max(1, Math.ceil(totalGuides / DIRECTORY_PAGE_SIZE));
  const pageNum = parseDirectoryPage(rawPage, totalPages);

  if (!pageNum) {
    notFound();
  }

  const sliceStart = (pageNum - 1) * DIRECTORY_PAGE_SIZE;
  const items = allPosts.slice(sliceStart, sliceStart + DIRECTORY_PAGE_SIZE);
  const startIndex = sliceStart + 1;
  const endIndex = sliceStart + items.length;

  return (
    <DirectoryIndexView
      page={pageNum}
      totalPages={totalPages}
      totalGuides={totalGuides}
      items={items}
      startIndex={startIndex}
      endIndex={endIndex}
    />
  );
}
