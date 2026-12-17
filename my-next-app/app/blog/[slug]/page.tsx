import { Suspense } from "react";

export async function generateStaticParams() {
  return [
    { slug: "nextjs-vvedenie" },
    { slug: "react-osnovy" },
  ];
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <article>
      <h1>Статья: {slug}</h1>
    </article>
  );
}

export default function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p>Загрузка статьи...</p>}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
