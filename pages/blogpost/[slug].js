import styles from "../../styles/BlogPost.module.css";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const Blog = () => {
  const router = useRouter();
  const { slug } = router.query;

  const [blogData, setBlogData] = useState();

  useEffect(() => {
    if (!router.isReady || !slug) return;

    async function fetchBlog() {
      const response = await fetch(
        `http://localhost:3000/api/blog?slug=${slug}`
      );
      const json = await response.json();
      setBlogData(json);
    }

    fetchBlog();
  }, [router.isReady, slug]);

  return (
    <div className={styles.container}>
      {blogData && (
        <main className={styles.main}>
          <h1>{blogData.title}</h1>
          <hr />
          <div>{blogData.content}</div>
        </main>
      )}
    </div>
  );
};

export default Blog;
