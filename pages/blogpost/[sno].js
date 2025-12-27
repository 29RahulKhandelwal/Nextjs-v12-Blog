import { useRouter } from "next/router";
import React from "react";

const Post = () => {
  const router = useRouter();
  const { sno } = router.query;
  return <div>{sno}</div>;
};

export default Post;
