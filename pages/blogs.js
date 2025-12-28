import React, { useEffect, useState } from "react";
import styles from "../styles/Blogs.module.css";
import Link from "next/link";

const Blogs = () => {
  const [blogsData, setBlogsData] = useState([]);

  async function fetchBlogs() {
    const response = await fetch("http://localhost:3000/api/blogs");
    const json = await response.json();
    setBlogsData(json);
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {blogsData?.map((blog) => (
          <div key={blog.slug}>
            <Link href={`/blogpost/${blog.slug}`}>
              <a className={styles.blogItemh3}>{blog.title}</a>
            </Link>
            <p className={styles.blogItemp}>{blog.content.slice(0, 250)}...</p>
            <button className={styles.btn}>Read More</button>
          </div>
        ))}
      </main>
    </div>
  );
};

export default Blogs;
