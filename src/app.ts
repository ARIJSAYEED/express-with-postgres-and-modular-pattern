import express, {
  type Application,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
import globalErrorHandler from "./middleware/globalErrorHandler";

const app: Application = express();

// middlewares
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// custom-middlewares
app.use(logger);

// UserRoutes
app.use("/api/v1/users", userRoute);

// ProfileRoutes
app.use("/api/v1/profiles", profileRoute);

// AuthRoutes
app.use("/api/v1/auth", authRoute);

// Root API Response
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    module: "Module-08",
    title: "Postgresql essentials and connecting express with postgres",
  });
});

// Global Error Handling Middleware
app.use(globalErrorHandler);

export default app;
