import { allPosts, getPost } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { title, description } = getPost((await params).slug);
  return { title, description };
}

export default async function Post({ params }) {
  const post = getPost((await params).slug);
  return (
<main id="main">
    <article className="post">
      <header className="post-head">
        <div className="container post-narrow">
          <p className="kicker">The Avenue Letter &middot; Merrow &amp; Lisle</p>
          <h1>{post.title}</h1>
          <p className="post-meta"><span>From Greenwich Avenue</span><span>{post.date}</span></p>
        </div>
      </header>

      <div className="container post-wide">
        <figure className="window post-lead">
          <img src={post.cover} width="1200" height="800" alt={post.alt} />
        </figure>
      </div>

      <div className="container post-narrow">
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />

        <p className="post-back"><a className="link-arrow" href="/blog/">Back to the Journal</a></p>
      </div>
    </article>
  </main>
  );
}
