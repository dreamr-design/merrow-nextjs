export default function PostList({ posts, paginator }) {
  return (
<main id="main">
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div>
          <p className="kicker">Journal</p>
          <h1>The Avenue Letter, <span className="accent">from six principals.</span></h1>
        </div>
        <p className="lead">Notes on selling, buying and keeping remarkable houses on the Gold Coast, written at our desks on Greenwich Avenue and Church Lane. One letter every six weeks or so, never a market forecast.</p>
      </div>
    </section>

    <section className="section" aria-labelledby="letters-title">
      <div className="container">
        <h2 id="letters-title" className="sr-only">Latest letters</h2>
        <div className="post-list">
          {posts.map((post) => (
            <article key={post.slug} className="post-card">
              <figure className="post-card-photo">
                <img src={post.cover} width="1200" height="800" loading="lazy" alt={post.alt} />{' '}
                <span className="plate">Letter</span>
              </figure>
              <div className="post-card-body">
                <p className="dossier-place">From Greenwich Avenue</p>
                <h3><a href={post.url}>{post.title}</a></h3>
                <p className="post-card-excerpt">{post.description}</p>
                <p className="post-card-by"><span>Merrow &amp; Lisle</span><span className="post-date">{post.date}</span></p>
              </div>
            </article>
          ))}
        </div>

        <nav className="pagination" aria-label="Blog pages">
          {paginator.prev && (<><a className="pagination-step" href={paginator.prev}>&larr; Newer letters</a></>)}{' '}
          {paginator.next && (<><a className="pagination-step pagination-older" href={paginator.next}>Older letters &rarr;</a></>)}
        </nav>
      </div>
    </section>
  </main>
  );
}
