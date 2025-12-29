import styles from "../styles/Blogs.module.css";
import Link from "next/link";
import * as fs from "fs";

const Blogs = ({ blogsData }) => {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {blogsData?.map((blog) => (
          <div key={blog.slug}>
            <Link href={`/blogpost/${blog.slug}`}>
              <a className={styles.blogItemh3}>{blog.title}</a>
            </Link>
            <p className={styles.blogItemp}>{blog.metadesc.slice(0, 250)}...</p>
            <button className={styles.btn}>Read More</button>
          </div>
        ))}
      </main>
    </div>
  );
};

export async function getStaticProps() {
  const data = await fs.promises.readdir("blogData");
  const blogs = [];
  for (let i = 0; i < data.length; i++) {
    const blog = await fs.promises.readFile(`blogData/${data[i]}`, "utf-8");
    blogs.push(JSON.parse(blog));
  }

  return {
    props: {
      blogsData: blogs,
    }, // will be passed to the page component as props
  };
}

export default Blogs;
