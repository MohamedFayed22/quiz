import e from "express";
import express from "express";
import { checkConnection, checkSync } from "./DB/connection.js";
import userRouter from "./modules/users/user.controller.js";
import postRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";
const app = express();
const port = 3000;

const bootstrap = () => {
  app.use(express.json());

  checkConnection();

  checkSync();

  app.get("/", (req, res) => {
    res.status(200).json({ message: "hello world" });
  });

  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  app.use("{/*demo}", (req, res) => {
    res.status(404).json({ message: "route not found" });
  });

  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
};

export default bootstrap;
