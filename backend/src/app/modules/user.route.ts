import { Router } from "express";
import { userController } from "./user/user.controller.js";

import { ValidationCheck } from "../middleware/validationCheck";
import { createUserValidation } from "./user/user.validation";
import { authCheck } from "../middleware/authCheck.js";


const router = Router();

router.get('/all-users', authCheck, userController.getUsers);

router.post('/create-user',

    ValidationCheck(createUserValidation),
    userController.createUser,

)

export const userRoute = router;








