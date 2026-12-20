import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const dynamicParams = false;

export const metadata = {
  title: "The Avenue Letter | Merrow & Lisle Private Real Estate",
  description: "Notes from the six principals of Merrow & Lisle on private treaty sales, pricing, estates, waterfront houses and the Gold Coast market, written from Greenwich Avenue.",
};

// A static export refuses a dynamic route with no pages, so a blog of one list page writes it here as page 1
export function generateStaticParams() {
  const pages = listPages();
  return (pages.length > 1 ? pages.slice(1) : pages).map((page) => ({ number: String(page.number) }));
}

export default async function BlogPage({ params }) {
  const { number } = await params;
  return <PostList {...listPages()[Number(number) - 1]} />;
}
