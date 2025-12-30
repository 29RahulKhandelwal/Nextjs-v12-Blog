import styles from "../styles/Blogs.module.css";
import Link from "next/link";
import * as fs from "fs";
import Head from "next/head";
import { useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

const Blogs = ({ blogsData, length }) => {
  const [blogs, setBlogs] = useState(blogsData || []);
  const [count, setCount] = useState(2);

  const fetchData = async () => {
    let response = await fetch(
      `http://localhost:3000/api/blogs/?count=${count + 2}`
    );
    setCount(count + 2);
    let json = await response.json();
    setBlogs(json);
  };

  return (
    <>
      <Head>
        <title>Blogs</title>
        <meta name="description" content="Developer Blogs Page" />
        <meta name="keywords" content="nextjs, blogs, reactjs" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles.container}>
        <main className={styles.main}>
          <InfiniteScroll
            dataLength={blogs.length} //This is important field to render the next data
            next={fetchData}
            hasMore={length !== blogs.length}
            loader={<h4>Loading...</h4>}
            endMessage={
              <p style={{ textAlign: "center" }}>
                <b>Yay! You have seen it all</b>
              </p>
            }
          >
            {blogs?.map((blog, i) => (
              <div key={i}>
                <Link href={`/blogpost/${blog.slug}`}>
                  <a className={styles.blogItemh3}>{blog.title}</a>
                </Link>
                <p className={styles.blogItemp}>
                  {blog.metadesc.slice(0, 250)}...
                </p>
                <button className={styles.btn}>Read More</button>
              </div>
            ))}
          </InfiniteScroll>
        </main>
      </div>
    </>
  );
};

export async function getStaticProps() {
  const data = await fs.promises.readdir("blogData");
  const length = data.length;
  const blogs = [];
  for (let i = 0; i < 2; i++) {
    const blog = await fs.promises.readFile(`blogData/${data[i]}`, "utf-8");
    blogs.push(JSON.parse(blog));
  }

  return {
    props: {
      blogsData: blogs,
      length,
    }, // will be passed to the page component as props
  };
}

export default Blogs;
