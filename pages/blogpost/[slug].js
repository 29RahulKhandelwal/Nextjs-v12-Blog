import Head from "next/head";
import styles from "../../styles/BlogPost.module.css";
import * as fs from "fs";

const Blog = ({ blogData }) => {
  function createMarkup(content) {
    return { __html: content };
  }

  return (
    <>
      <Head>
        <title>{blogData.title ? blogData.title : "Blog"}</title>
        <meta name="description" content="Developer Blogs Page" />
        <meta name="keywords" content="nextjs, blogs, reactjs" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles.container}>
        {blogData && (
          <main className={styles.main}>
            <h1>{blogData.title}</h1>
            <hr />
            <div dangerouslySetInnerHTML={createMarkup(blogData.content)}></div>
          </main>
        )}
      </div>
    </>
  );
};

export async function getStaticPaths() {
  let allBlogs = await fs.promises.readdir(`blogdata`);
  allBlogs = allBlogs.map((item) => {
    return { params: { slug: item.split(".")[0] } };
  });

  return {
    paths: allBlogs,
    fallback: false, // false or 'blocking
  };
}

export async function getStaticProps(context) {
  const { slug } = context.params;
  const blog = await fs.promises.readFile(`blogdata/${slug}.json`, "utf-8");

  return {
    props: {
      blogData: JSON.parse(blog),
    }, // will be passed to the page component as props
  };
}

export default Blog;
