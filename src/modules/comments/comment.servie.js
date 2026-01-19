import { Op } from "sequelize";
import Comment from "../../DB/models/comment.model.js";

export const createComment = async (req, res) => {
  try {
    const { content, post_id, user_id } = req.body;

    if (!content || !post_id || !user_id) {
      return res
        .status(400)
        .json({ message: "Content, post_id and user_id are required" });
    }

    if (!(await Post.findByPk(post_id))) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (!(await User.findByPk(user_id))) {
      return res.status(404).json({ message: "User not found" });
    }

    const newComment = await Comment.create({ content, post_id, user_id });
    res
      .status(201)
      .json({ message: "Comment created successfully", data: newComment });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { content, user_id } = req.body;
    const comment = await Comment.findByPk(id);

    if (comment.user_id !== user_id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to update this comment" });
    }

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    comment.content = content || comment.content;

    await comment.save();

    res
      .status(200)
      .json({ message: "Comment updated successfully", data: comment });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const findOrCreateComent = async (req, res) => {
  try {
    const { content, post_id, user_id } = req.body;

    if (!content || !post_id || !user_id) {
      return res
        .status(400)
        .json({ message: "Content, post_id and user_id are required" });
    }

    const [comment, created] = await Comment.findOrCreate({
      where: { content, post_id, user_id },
      defaults: { content, post_id, user_id },
    });

    if (created) {
      res
        .status(200)
        .json({ message: "Comment found or created", data: comment });
    } else {
      res.status(200).json({ message: "Comment found", data: comment });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const searchCommentsByContent = async (req, res) => {
  try {
    const { word } = req.query;
    const comments = await Comment.findAndCountAll({
      where: {
        content: { [Op.like]: `%${word}%` },
      },
    });

    if (comments.count === 0) {
      return res.status(404).json({ message: "No comments found" });
    }

    res.status(200).json({
      message: "Comments found",
      count: comments.count,
      comments: comments.rows,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await Comment.findAll({
      where: { post_id: postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    if (comments.length === 0) {
      return res
        .status(404)
        .json({ message: "No comments found for this post" });
    }

    res
      .status(200)
      .json({ message: "Newest comments retrieved", data: comments });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};

export const getCommentWithDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findByPk(id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
        {
          model: Post,
          attributes: ["id", "title", "content"],
        },
      ],
    });

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res
      .status(200)
      .json({ message: "Comment retrieved successfully", data: comment });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error });
  }
};
