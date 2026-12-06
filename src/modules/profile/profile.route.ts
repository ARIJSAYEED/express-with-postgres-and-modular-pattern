import { Router } from "express";
import { profileController } from "./profile.controller";

const router = Router();

// Method => POST
router.post("/", profileController.createProfile);

export const profileRoute = router;
