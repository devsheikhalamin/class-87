import { Router } from "express";
import { categoryController } from "./Category.controller";


const router = Router();

router.post("/create", categoryController.create);
router.post("/update/:id", categoryController.update);
router.post("/delete/:id", categoryController.catDelete);
router.get("/all-categories", categoryController.allCategories);
router.get("/view-category/:id", categoryController.viewCategory);

export const categoryRoute = router;