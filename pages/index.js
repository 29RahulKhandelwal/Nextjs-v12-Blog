import Head from "next/head";
import styles from "../styles/Home.module.css";
// import Image from "next/image";

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Developer Blogs</title>
        <meta name="description" content="Developer Blogs App" />
        <meta name="keywords" content="nextjs, blogs, reactjs" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className={styles.main}>
        <div className={styles.imagewrap}>
          {/* <Image
            className={styles.myImg}
            src="/homeimg.jfif"
            width={237}
            height={158}
            alt="cover-image"
          /> */}{" "}
          {/* Cannot use Next Image component in SSG */}
          <img
            className={styles.myImg}
            src="/homeimg.jfif"
            width={237}
            height={158}
            alt="cover-image"
          />
        </div>
        <h1 className={styles.title}>
          <span className="dummy">&lt;Developer Blogs /&gt;</span>
        </h1>

        <div>
          <h2 className={styles.h2}>Latest Blogs</h2>
          <div>
            <h3 className={styles.h3}>How to learn JavaScript in 2022?</h3>
            <p>
              JavaScript is the language used to design logic for the web. Lorem
              ipsum dolor sit amet consectetur adipisicing elit. Hic error
              voluptatum impedit!
            </p>
            <button className={styles.btn}>Read More</button>
          </div>
          <div>
            <h3 className={styles.h3}>How to learn JavaScript in 2022?</h3>
            <p className={styles.p}>
              JavaScript is the language used to design logic for the web
            </p>
            <button className={styles.btn}>Read More</button>
          </div>
          <div>
            <h3 className={styles.h3}>How to learn JavaScript in 2022?</h3>
            <p>JavaScript is the language used to design logic for the web</p>
            <button className={styles.btn}>Read More</button>
          </div>
        </div>
      </main>

      <footer className={styles.footer}></footer>
    </div>
  );
}
