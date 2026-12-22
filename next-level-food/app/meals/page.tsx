type Params = {
  params: {
    slug: string;
  };
};

export default async function MealsPage({ params }: Params) {
  const { slug } = await params;
  return (
    <main>
      <h1 style={{ color: 'white', textAlign: 'center' }}>
        Meals Page
      </h1>
      <p>Slug: {slug}</p>
    </main>
  );
}