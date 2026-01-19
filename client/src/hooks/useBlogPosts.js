import { useEffect, useState } from "react";
import axios from "axios";

function useBlogPosts() {
  // ===== state รวม logic ที่ซ้ำ =====
  const [posts, setPosts] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getPosts = async () => {
      try {
        setIsError(false);
        setIsLoading(true);

        const results = await axios("http://localhost:4000/posts");
        setPosts(results.data.data);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getPosts();
  }, []);

  
  return {
    posts,
    isError,
    isLoading,
  };
}

export default useBlogPosts;
