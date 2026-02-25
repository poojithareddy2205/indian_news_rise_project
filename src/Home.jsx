import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("top");
  const [loading, setLoading] = useState(true);

  const categories = [
    { key: "top", label: "Top News" },
    { key: "sports", label: "Sports" },
    { key: "business", label: "Business" },
    { key: "politics", label: "Politics" },
    { key: "technology", label: "Technology" },
    { key: "entertainment", label: "Entertainment" },
    { key: "health", label: "Health" },
  ];

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        // Example News API (you can replace with your own later)
        const res = await axios.get(
          `https://newsapi.org/v2/top-headlines?country=in&category=${category === "top" ? "general" : category}&apiKey=d5a4afa706b44e8aad8a4574e13c96f7`
        );
        setNews(res.data.articles.slice(0, 12));
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchNews();
  }, [category]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">
            🇮🇳 India News Portal
          </h1>
          <nav className="space-x-3">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`px-3 py-1 rounded-lg text-sm font-semibold transition ${
                  category === c.key
                    ? "bg-blue-600 text-white"
                    : "hover:bg-blue-100"
                }`}
              >
                {c.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* News Grid */}
      <main className="max-w-7xl mx-auto p-6">
        {loading ? (
          <p className="text-center text-lg text-gray-500">Loading news...</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((article, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
              >
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <h2 className="font-semibold text-lg mb-2 hover:text-blue-600">
                    {article.title}
                  </h2>
                  <p className="text-sm text-gray-600 mb-3">
                    {article.description?.substring(0, 100)}...
                  </p>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 text-sm font-medium hover:underline"
                  >
                    Read more →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
