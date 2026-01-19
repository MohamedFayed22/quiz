import { Router } from "express";
import {
  createPost,
  deletePost,
  getAllPosts,
  postWithCommentCounts,
} from "./post.service.js";
const postRouter = Router();

postRouter.post("/", createPost);
postRouter.delete("/:id", deletePost);
postRouter.get("/details", getAllPosts);
postRouter.get("/comment-count", postWithCommentCounts);

export default postRouter;
