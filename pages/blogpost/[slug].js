import styles from "../../styles/BlogPost.module.css";

const Blog = ({ blogData }) => {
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

export async function getServerSideProps(context) {
  const { slug } = context.query;
  const response = await fetch(`http://localhost:3000/api/blog?slug=${slug}`);
  const json = await response.json();

  return {
    props: {
      blogData: json,
    }, // will be passed to the page component as props
  };
}

export default Blog;
