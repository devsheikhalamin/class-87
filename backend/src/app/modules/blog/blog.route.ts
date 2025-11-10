import { Router } from "express";
import { blogController } from "./blog.controller";
const router = Router();


router.get("/all", blogController.blogs);
router.post("/create", blogController.create);
router.post("/update/:id", blogController.update);
router.get("/single-blog/:id", blogController.singleBlog);


export const blogRoute = router;