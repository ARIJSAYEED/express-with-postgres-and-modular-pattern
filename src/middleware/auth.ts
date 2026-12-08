import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import type { Role } from "../types";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // first => check if the token exists
      const token = req.headers.authorization;
      if (!token) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      // second => verify the token
      const decode = jwt.verify(
        token as string,
        config.jwt_secret_key,
      ) as JwtPayload;

      const user = await pool.query(
        `
      SELECT * FROM users WHERE email=$1
      `,
        [decode.email],
      );

      // third => check if the user exists in the database
      if (user.rowCount === 0) {
        return res.status(404).json({
          success: false,
          message: "User Not Found!",
        });
      }

      // fourth => check users status
      if (!user.rows[0].is_active) {
        return res.status(403).json({
          success: false,
          message: "Forbidden Access!",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      req.user = decode;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
