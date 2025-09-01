import { Article, directus, readItems } from "@/lib/directus";
import { GetStaticPaths, GetStaticProps } from "next";
import { useEffect, useState } from "react";
import WebLayout from "../components/Templates/WebLayout";
import PhoneLayout from "../components/Templates/PhoneLayout";
import ArticleDetail from "../components/Organisms/ArticleDetail";
import MobileArticleDetail from "../components/Organisms/MobileArticleDetail";
MobileArticleDetail;

const Page = ({
  article,
  popularArticles,
}: {
  article: Article;
  popularArticles: Article[];
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      {isMobile ? (
        <PhoneLayout>
          <MobileArticleDetail
            article={article}
            popularArticles={popularArticles}
          />
        </PhoneLayout>
      ) : (
        <WebLayout>
          <ArticleDetail article={article} popularArticles={popularArticles} />
        </WebLayout>
      )}
    </main>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const articles = await directus.request(
    readItems("articles", {
      fields: ["slug"],
      filter: { status: { _eq: "published" } },
    })
  );

  const paths = articles.map((article) => ({
    params: { slug: article.slug },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;

  const articles = await directus.request(
    readItems("articles", {
      filter: { slug: { _eq: slug } },
      limit: 1,
      fields: [
        "id",
        "title",
        "body_wysiwyg",
        "slug",
        "date_created",
        "tags.tags_id.id",
        "tags.tags_id.name",
      ],
      deep: {
        tags: {
          _fields: ["tags_id"],
          tags_id: {
            _fields: ["id", "name"],
          },
        },
      },
    })
  );

  const popularArticles = await directus.request(
    readItems("articles", {
      sort: ["-view_count"],
      limit: 4,
      fields: ["id", "title", "slug", "body_wysiwyg", "view_count"],
    })
  );

  console.log(articles);

  return {
    props: {
      article: articles?.[0] || null,
      popularArticles: popularArticles || [],
    },
    revalidate: 60,
  };
};

export default Page;
