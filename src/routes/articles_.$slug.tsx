import { createFileRoute } from "@tanstack/react-router";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import type { Article } from "../types/article";

export const Route = createFileRoute("/articles_/$slug")({
  loader: async ({ params }) => {
    const res = await fetch(
      `http://localhost:1337/api/articles?filters[slug][$eq]=${params.slug}&populate=category`
    );
    const data = await res.json();
    const article = data.data?.[0] as Article | undefined;
    return { article };
  },

  component: RouteComponent,
});

function RouteComponent() {
  const { article } = Route.useLoaderData() as { article?: Article };

  if (!article) {
    return <div className="p-6">Artikeln hittades inte.</div>;
  }

  return (
    <article className="prose lg:prose-xl max-w-none p-6">
      <h1 className="mb-2">{article.title}</h1>

      {article.category && (
        <p className="text-sm text-gray-500 mb-6">
          Kategori: {article.category.name}
        </p>
      )}
      <BlocksRenderer
        content={article.content as BlocksContent}
        blocks={{
          paragraph: ({ children }) => <p>{children}</p>,
          heading: ({ children, level }) => {
            switch (level) {
              case 1:
                return <h1>{children}</h1>;
              case 2:
                return <h2>{children}</h2>;
              case 3:
                return <h3>{children}</h3>;
              case 4:
                return <h4>{children}</h4>;
              case 5:
                return <h5>{children}</h5>;
              case 6:
                return <h6>{children}</h6>;
              default:
                return <p>{children}</p>;
            }
          },
          list: ({ children, format }) =>
            format === "ordered" ? <ol>{children}</ol> : <ul>{children}</ul>,
          "list-item": ({ children }) => <li>{children}</li>,
          image: ({ image }) => (
            <figure>
              <img
                src={image.url}
                alt={image.alternativeText || ""}
                className="rounded-xl"
              />
              {image.caption && (
                <figcaption className="text-sm text-gray-500">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ),
        }}
      />

      <p className="text-xs text-gray-400 mt-10">
        Publicerad: {new Date(article.publishedAt).toLocaleDateString("sv-SE")}
      </p>
    </article>
  );
}
