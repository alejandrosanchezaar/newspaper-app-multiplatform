import { Card, Button, Spinner } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getArticles } from "../services/apiClient";
import type { Article } from "../services/apiClient";

export default function Main() {
  const navigate = useNavigate();
  const categories = [
    "All",
    "National",
    "Economy",
    "Sports",
    "International",
    "Technology",
  ];
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "All",
  ]);

  // Filter articles based on selected categories
  const filteredArticles = articles.filter((article) => {
    if (selectedCategories.includes("All")) return true;
    return selectedCategories.includes(article.category);
  });

  // Function to toggle category selection
  const toggleCategory = (cat: string) => {
    if (cat === "All") {
      setSelectedCategories((prev) => (prev.includes("All") ? [] : ["All"]));
      return;
    }

    setSelectedCategories((prev) => {
      const isSelected = prev.includes(cat);
      return isSelected
        ? prev.filter((c) => c !== cat)
        : [...prev.filter((c) => c !== "All"), cat];
    });
  };

  useEffect(() => {
    // Function to fetch article list using the API client
    async function fetchArticles() {
      try {
        const data = await getArticles();
        setArticles(data);
      } catch (err: any) {
        setError(err.message || "Error fetching articles");
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, []);

  return (
    <div className="p-4 sm:p-6">
      {/* Header part */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-2">Global News</h1>
      <p className="text-sm sm:text-base text-gray-500 mb-6">
        Browse headlines and refine by category.
      </p>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map((cat) => (
          <Button
            key={cat}
            size="sm"
            pill
            onClick={() => toggleCategory(cat)}
            className={`cursor-pointer transition-all duration-200 border
            ${
              selectedCategories.includes(cat)
                ? "bg-blue-700 border-blue-700 text-white"
                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-100 hover:border-blue-700 hover:text-blue-700"
            }
        `}
          >
            {cat}
          </Button>
        ))}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-16">
          <Spinner size="xl" aria-label="Loading articles" />
        </div>
      )}

      {error && <p className="text-red-500">{error}</p>}

      {/* Cards list of articles */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Card
              key={article.id}
              className="w-full h-full hover:shadow-lg hover:bg-gray-100 hover:-translate-y-1 transition-all duration-200"
              renderImage={() => (
                <img
                  src={
                    article.thumbnail_image
                      ? `data:${article.thumbnail_media_type};base64,${article.thumbnail_image}`
                      : "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=60"
                  }
                  alt={article.title}
                  className="rounded-t-lg object-cover h-40 sm:h-48 w-full"
                />
              )}
            >
              <div className="flex flex-col grow justify-start">
                <p className="font-light text-xs sm:text-sm text-blue-700 mb-1">
                  {article.category}
                </p>

                <h5 className="line-clamp-2 text-xl sm:text-2xl font-bold tracking-tight text-gray-900 mb-4">
                  {article.title}
                </h5>

                <p className="line-clamp-1 text-sm sm:text-base font-light text-gray-500 mb-2">
                  {article.subtitle}
                </p>

                <div
                  className="line-clamp-3 prose prose-sm sm:prose-base font-medium max-w-none text-gray-700 mb-4"
                  dangerouslySetInnerHTML={{ __html: article.abstract }}
                ></div>

                <p className="font-extralight text-gray-700 text-xs sm:text-sm mb-8">
                  Updated {new Date(article.update_date).toLocaleString()}
                </p>

                <Button
                  className="mt-auto cursor-pointer"
                  size="sm"
                  onClick={() => navigate(`/article/${article.id}`)}
                >
                  Read more
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
