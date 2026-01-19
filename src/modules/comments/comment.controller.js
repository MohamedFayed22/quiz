import { Router } from "express";
import {
  createComment,
  findOrCreateComent,
  getCommentWithDetails,
  getNewestComments,
  searchCommentsByContent,
  updateComment,
} from "./comment.servie.js";
const commentRouter = Router();

commentRouter.post("/", createComment);
commentRouter.patch("/:id", updateComment);
commentRouter.post("/find-or-create", findOrCreateComent);
commentRouter.get("/search", searchCommentsByContent);
commentRouter.get("/newest/:postId", getNewestComments);
commentRouter.get("/details/:id", getCommentWithDetails);

export default commentRouter;
