import { Card, Button, Spinner } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import type { ArticleDetail } from "../services/apiClient";
import { useEffect, useState } from "react";
import { getArticleById } from "../services/apiClient";
import { useParams } from "react-router-dom";

export default function ArticleDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>(); // obtienes el id de la ruta
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    async function fetchArticle() {
      if (!id) return;
      try {
        const data = await getArticleById(id);
        setArticle(data);
      } catch (err: any) {
        setError(err.message || "Error fetching article");
      } finally {
        setLoading(false);
      }
    }

    fetchArticle();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center py-60 text-center">
        <Spinner size="xl" aria-label="Loading articles" />
      </div>
    );

  if (error) return <p className="text-red-500">{error}</p>;

  if (!article) return <p className="text-gray-700">Article not found</p>;
  return (
    <div className="p-6">
      {/* TODO: completar el detalle del articulo */}
      <Card className="w-full h-full">
        <p>{article.title}</p>
      </Card>
    </div>
  );
}
