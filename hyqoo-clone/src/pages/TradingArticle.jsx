import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

const TradingArticle = () => {
  const { category } = useParams();
  const { state } = useLocation();

  const [article, setArticle] = useState(null);
  const fetchTrending = async () => {
    try {
      const response = await axios.get(
        `https://hyqoo.perisync.work/api/v1/hq/public/blog/list`,
        {
          params: {
            category: "featured",
            size: 10,
            page: 1,
            sortBy: "published_at",
            sortOrder: "desc",
          },
          headers: {
            "Content-Type": "application/json",
            Token: "9Gp6EwkYZ0wQoev8FoFU",
          },
        }
      );
      console.log("trending resp ", response);
      if (response?.data?.data) {
        setTrendingArticles(response?.data?.data);
      }
    } catch (error) {
      console.error("Error fetching trending blogs:", error);
    }
  };

  useEffect(() => {
    if (state?.id) {
      console.log("state", state);
      fetchTrending(state.id, category, slug);
    }
  }, [category, slug]);

  return <div>{article?.title}</div>;
};

export default TradingArticle;
