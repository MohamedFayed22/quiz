import { Router } from "express";
import {
  getAllUsers,
  getUserByEmail,
  getUserById,
  signup,
  updateUser,
} from "./user.service.js";
const userRouter = Router();

userRouter.get("/", getAllUsers);
userRouter.post("/signup", signup);
userRouter.put("/:id", updateUser);
userRouter.get("/by-email/:email", getUserByEmail);
userRouter.get("/:id", getUserById);

export default userRouter;
