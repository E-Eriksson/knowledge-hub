import { createFileRoute, Link } from "@tanstack/react-router";

import type { Article } from "../types/article";

export const Route = createFileRoute("/articles")({
  loader: async () => {
    const res = await fetch("http://localhost:1337/api/articles");
    const data = await res.json();
    return { articles: data.data as Article[] };
  },

  component: RouteComponent,
});

function RouteComponent() {
  const { articles } = Route.useLoaderData() as { articles: Article[] };

  if (!articles || articles.length === 0) {
    return <div>Inga artiklar hittades.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Artiklar</h1>
      <ul className="space-y-4">
        {articles.map((article) => (
          <li key={article.id} className="border-b pb-2">
            <Link
              to={`/articles/${article.slug}`}
              className="text-blue-600 hover:underline text-lg font-medium"
            >
              {article.title}
            </Link>

            {article.category && (
              <p className="text-sm text-gray-500">
                Kategori: {article.category.name}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
