import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

// Method => POST
router.post("/", userController.createUser);

// Method => GET
router.get("/", userController.getAllUser);

// Method => SINGLE GET
router.get("/:id", userController.getSingleUser);

// Method => PUT
router.put("/:id", userController.updateUser);

// Method => DELETE
router.delete("/:id", userController.deleteUser);

export const userRoute = router;
