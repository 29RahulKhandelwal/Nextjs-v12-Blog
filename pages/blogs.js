import React from "react";
import styles from "../styles/Blogs.module.css";
import Link from "next/link";

const blogs = () => {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <div>
          <Link href={"/blogpost/learn-js"}>
            <a className={styles.blogItemh3}>
              How to learn JavaScript in 2022?
            </a>
          </Link>
          <p className={styles.blogItemp}>
            JavaScript is the language used to design logic for the web. Lorem
            ipsum dolor sit amet consectetur adipisicing elit. Hic error
            voluptatum impedit!
          </p>
          <button className={styles.btn}>Read More</button>
        </div>
        <div>
          <Link href={"/blogpost/learn-js"}>
            <a className={styles.blogItemh3}>
              How to learn JavaScript in 2022?
            </a>
          </Link>
          <p className={styles.blogItemp}>
            JavaScript is the language used to design logic for the web. Lorem
            ipsum dolor sit amet consectetur adipisicing elit. Hic error
            voluptatum impedit!
          </p>
          <button className={styles.btn}>Read More</button>
        </div>
        <div>
          <Link href={"/blogpost/learn-js"}>
            <a className={styles.blogItemh3}>
              How to learn JavaScript in 2022?
            </a>
          </Link>
          <p className={styles.blogItemp}>
            JavaScript is the language used to design logic for the web. Lorem
            ipsum dolor sit amet consectetur adipisicing elit. Hic error
            voluptatum impedit!
          </p>
          <button className={styles.btn}>Read More</button>
        </div>
      </main>
    </div>
  );
};

export default blogs;
