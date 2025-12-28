import styles from "../../styles/BlogPost.module.css";
import { useRouter } from "next/router";
import React from "react";

const Blog = () => {
  const router = useRouter();
  const { slug } = router.query;
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1>{slug && slug}</h1>
        <hr />
      </main>
    </div>
  );
};

export default Blog;
