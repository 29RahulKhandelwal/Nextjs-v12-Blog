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
  return {
    paths: [
      {
        params: {
          slug: "how-to-learn",
        },
      },
      {
        params: {
          slug: "how-to",
        },
      },
      {
        params: {
          slug: "lorem-100",
        },
      },
    ],
    fallback: true, // false or 'blocking
  };
}

export async function getStaticProps(context) {
  const { slug } = context.params;
  const blog = await fs.promises.readFile(`blogData/${slug}.json`, "utf-8");

  return {
    props: {
      blogData: JSON.parse(blog),
    }, // will be passed to the page component as props
  };
}

export default Blog;
