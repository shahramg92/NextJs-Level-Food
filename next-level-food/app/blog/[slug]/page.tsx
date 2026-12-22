type Params = Promise<{ slug: string }>;

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  return <main>
    <h1>Blog Post</h1>
    <p>Slug: {slug}</p>
  </main>
}