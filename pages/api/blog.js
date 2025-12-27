import * as fs from "fs";

export default function handler(req, res) {
  const { slug } = req.query;
  fs.readFile(`blogData/${slug}.json`, "utf-8", (err, data) => {
    if (err) {
      res.status(500).json({ error: err.message });
    }
    res.status(200).json(JSON.parse(data));
  });
}
