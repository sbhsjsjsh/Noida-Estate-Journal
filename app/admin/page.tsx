import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Admin Console – Live Routes & SEO Inventory',
  description: 'Protected administration view for Noida Estate Journal routes.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
