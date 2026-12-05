import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoute } from "./modules/users/user.route";

const app: Application = express();

// middlewares
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// UserRoutes
app.use("/api/v1/users", userRoute);

// Root API Response
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    module: "Module-08",
    title: "Postgresql essentials and connecting express with postgres",
  });
});

export default app;
