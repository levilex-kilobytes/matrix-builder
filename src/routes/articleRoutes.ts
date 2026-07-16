import { Router } from "express";
import { authorize } from "../middleware/authorize";

const router = Router();

router.put("/articles/:id", authorize("update", "article"), (req, res) => {
  res.json({
    message: "Article updated successfully",
  });
});

export default router;
