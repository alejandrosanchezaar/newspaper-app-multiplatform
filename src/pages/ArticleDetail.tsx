import { Card, Button, Spinner } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import type { ArticleDetail } from "../services/apiClient";
import { useEffect, useState } from "react";
import { getArticleById } from "../services/apiClient";
import { useParams } from "react-router-dom";

export default function ArticleDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    // Function to fetch article details by ID using the API client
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

  const imageSrc = article.image_data
    ? `data:${article.image_media_type};base64,${article.image_data}`
    : "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=60";
  const imageAlt = article.image_description || article.title;

  return (
    <div className="p-4 sm:p-6 space-y-4">
      <Card className="w-full h-full">
        {/* Top Part */}
        <div className="flex flex-col justify-center items-center">
          <p className="font-extralight text-gray-700 text-xs sm:text-sm mb-2">
            Last updated {new Date(article.update_date).toLocaleString()}
          </p>
          <h1 className="text-2xl sm:text-3xl text-center font-bold tracking-tight text-gray-900mb-2">
            {article.title}
          </h1>
          <p className="font-light text-blue-700 text-xs sm:text-sm mb-4">
            {article.category}
          </p>
          <div className="text-center mb-6">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="max-w-full max-h-[250px] sm:max-h-[400px] rounded-xl border-2 border-gray-200 object-cover shadow-md"
            />
          </div>
        </div>

        {/* Body Part */}
        <div className="flex flex-col">
          <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-900 mb-2">
            {article.subtitle}
          </h1>
          <div
            className="prose prose-sm sm:prose-lg font-medium max-w-none text-gray-800 mb-4"
            dangerouslySetInnerHTML={{ __html: article.abstract }}
          ></div>
          <div
            className="prose prose-sm sm:prose-lg max-w-none text-gray-900"
            dangerouslySetInnerHTML={{ __html: article.body }}
          ></div>
        </div>

        {/* Bot Part */}
        <div className="flex justify-start mt-4">
          <Button
            size="sm"
            className="bg-white border border-gray-300 text-gray-700 transition-all duration-200 hover:bg-gray-100 hover:text-blue-700 hover:border-blue-700 cursor-pointer sm:size-md"
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
        </div>
      </Card>
    </div>
  );
}
