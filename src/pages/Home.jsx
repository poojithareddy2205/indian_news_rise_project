import React, { useEffect, useState } from "react";
import axios from "axios";
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Home = () => {
  const [category, setCategory] = useState("top");
  const [news, setNews] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState("India");
  const [searchQuery, setSearchQuery] = useState("");

  const NEWSDATA_API = "pub_c52922c9eb8f4b30af5e2af44aa421b9";
  const WEATHER_API = "55eba10e9bbcaf19a4880019d4792a3d";

  // Fetch news
  const fetchNews = async (selectedCategory, selectedRegion, query) => {
    try {
      setLoading(true);
      let url = "";

      if (query && query.trim() !== "") {
        url = `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API}&q=${query}&country=in&language=en`;
      } else {
        const searchRegion =
          selectedRegion !== "India" ? selectedRegion : "India";
        url = `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API}&q=${searchRegion}+${selectedCategory}&country=in&language=en`;
      }

      const res = await axios.get(url);
      setNews(res.data.results || []);
    } catch (err) {
      console.error("Error fetching news:", err);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather
  const fetchWeather = async (city = "Bengaluru") => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API}&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  };

  useEffect(() => {
    fetchNews(category, region, searchQuery);
    fetchWeather(region !== "India" ? region : "Bengaluru");
  }, [category, region]);

  const categories = [
    "Sports",
    "Politics",
    "Health",
    "Entertainment",
    "Technology",
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      fetchNews(category, region, searchQuery);
    }
  };

  return (
    <SkeletonTheme baseColor="#f5f3f3ff" highlightColor="#f5f5f5">
      <motion.div
        className="min-h-screen bg-white text-gray-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* HEADER */}
        <header className="bg-blue-100 flex flex-col md:flex-row justify-between items-center p-4">
          <h1 className="text-2xl md:text-3xl font-bold text-black">
            India Rise News
          </h1>
          <nav className="flex gap-6 text-black font-medium mt-2 md:mt-0">
            <a href="#" className="hover:text-blue-700">
              All News
            </a>
            <a href="#" className="hover:text-blue-700">
              Top Headlines
            </a>
          </nav>
          <form
            onSubmit={handleSearch}
            className="flex items-center mt-2 md:mt-0"
          >
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-gray-300 rounded-l-md px-3 py-1 w-40 md:w-60"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-1 rounded-r-md hover:bg-blue-700"
            >
              Search
            </button>
          </form>
        </header>

        {/* CATEGORY BUTTONS */}
        <section className="text-center mt-6">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">
            Stay Updated with India Rise News!
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat.toLowerCase())}
                className={`px-5 py-2 rounded-full text-white font-medium ${
                  category === cat.toLowerCase()
                    ? "bg-red-500"
                    : "bg-red-400 hover:bg-red-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* BREAKING NEWS MARQUEE */}
        <Marquee
          pauseOnHover
          speed={50}
          gradient={false}
          className="bg-gradient-to-r from-red-500 to-orange-400 text-white py-2 mt-6"
        >
          {news.length > 0 ? (
            news.slice(0, 10).map((article, idx) => (
              <span key={idx} className="mx-10">
                ⚡ {article.title}
              </span>
            ))
          ) : (
            <span className="mx-10">No breaking news available</span>
          )}
        </Marquee>

        {/* WEATHER CARD */}
        {weather && (
          <div className="max-w-md mx-auto mt-6 text-center bg-blue-50 rounded-xl shadow p-4">
            <h3 className="text-lg font-semibold">
              🌦️ Weather in {weather.name}
            </h3>
            <p className="text-gray-700">
              {weather.weather[0].description} — {weather.main.temp}°C
            </p>
            <p className="text-sm text-gray-600">
              Humidity: {weather.main.humidity}% | Wind: {weather.wind.speed} m/s
            </p>
          </div>
        )}

        {/* NEWS CARDS GRID */}
        <section className="mt-10 px-6 md:px-12">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} height={250} borderRadius={10} />
              ))}
            </div>
          ) : news.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {news.slice(0, 9).map((article, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white border rounded-xl shadow hover:shadow-lg overflow-hidden transition"
                  whileHover={{ scale: 1.02 }}
                >
                  {article.image_url && (
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2">{article.title}</h3>
                    <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                      {article.description
                        ? article.description.substring(0, 120)
                        : ""}
                    </p>
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600"
                    >
                      Read More
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-600">
              No news found for your filters.
            </div>
          )}
        </section>
      </motion.div>
    </SkeletonTheme>
  );
};

export default Home;
