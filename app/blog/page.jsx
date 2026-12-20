import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const metadata = {
  title: "The Avenue Letter | Merrow & Lisle Private Real Estate",
  description: "Notes from the six principals of Merrow & Lisle on private treaty sales, pricing, estates, waterfront houses and the Gold Coast market, written from Greenwich Avenue.",
};

export default function Blog() {
  return <PostList {...listPages()[0]} />;
}
