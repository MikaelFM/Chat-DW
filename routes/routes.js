import { Router } from 'express';
import { authValidate, usernameValidate } from "../middlewares/authMiddleware.js";
import { index, login } from "../controllers/pageController.js"
import { saveUser } from "../controllers/userController.js";

const router = Router();

router.get('/login', login)
router.get('/', authValidate, index);
router.post('/user/save', usernameValidate, saveUser);

export default router;