import * as fs from "fs";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const length = await fs.promises.readdir("contactdata");
    fs.promises.writeFile(
      `contactdata/cno:${length + 1}-user:req.body.name.json`,
      JSON.stringify(req.body)
    );
    res.status(200).json(req);
  } else {
    res.status(200).json("Invalid request");
  }
}
