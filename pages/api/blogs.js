import * as fs from "fs";

export default async function handler(req, res) {
  const data = await fs.promises.readdir("blogData");
  const blogs = [];
  for (let i = 0; i < data.length; i++) {
    const blog = await fs.promises.readFile(`blogData/${data[i]}`, "utf-8");
    blogs.push(JSON.parse(blog));
  }
  res.status(200).json(blogs);
}
