import * as fs from "fs";

export default async function handler(req, res) {
  const data = await fs.promises.readdir("blogData");
  const requestedData = data.slice(0, Number(req.query.count));
  const blogs = [];
  for (let i = 0; i < requestedData.length; i++) {
    const blog = await fs.promises.readFile(
      `blogData/${requestedData[i]}`,
      "utf-8"
    );
    blogs.push(JSON.parse(blog));
  }
  res.status(200).json(blogs);
}
