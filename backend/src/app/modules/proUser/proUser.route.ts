import { Router } from "express";
import { proUserController } from './proUser.controller';

const router = Router();

router.post("/proUser-create", proUserController.create);

export const ProUserRoute = router;