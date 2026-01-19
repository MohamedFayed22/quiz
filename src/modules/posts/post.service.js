import Comment from "../../DB/models/comment.model.js";
import Post from "../../DB/models/post.model.js";
import User from "../../DB/models/user.model.js";

export const createPost = async (req, res, next) => {
  try {
    const { title, content, user_id } = req.body;

    if (!title || !content || !user_id) {
      return res
        .status(400)
        .json({ message: "Title, content, and user_id are required" });
    }

    const newPost = await Post.create({ title, content, user_id });
    res
      .status(201)
      .json({ message: "Post created successfully", data: newPost });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { user_id } = req.body;

    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.user_id !== user_id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this post" });
    }

    await post.destroy();

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.findAll({
      include: [
        {
          model: User,
          foreignKey: "user_id",
          attributes: ["id", "name", "email"],
        },
        {
          model: Comment,
          foreignKey: "post_id",
          attributes: ["id", "content"],
        },
      ],
    });

    res
      .status(200)
      .json({ message: "Posts retrieved successfully", data: posts });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const postWithCommentCounts = async () => {
  try {
    const posts = await Post.findAll({
      include: [
        {
          model: Comment,
          attributes: [
            (commentCount = Sequelize.fn(
              "COUNT",
              Sequelize.col("Comments.id"),
            )),
          ],
        },
      ],
    });

    res.status(200).json({
      message: "Posts with comment counts retrieved successfully",
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};
