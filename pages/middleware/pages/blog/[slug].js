import Head from 'next/head';

export default function BlogPost({ blog }) {
  if (!blog) return <p>Post not found</p>;

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title> {/* Dynamic Meta  */}
        <meta name="description" content={blog.metaDescription} />
        <meta property="og:title" content={blog.title} /> {/* Open Graph  */}
      </Head>
      <main className="max-w-2xl mx-auto py-20">
        <h1 className="text-4xl font-extrabold">{blog.title}</h1>
        <div className="mt-6 text-lg">{blog.content}</div>
      </main>
    </>
  );
}

// In a real app, use getStaticProps or getServerSideProps to fetch by slug
