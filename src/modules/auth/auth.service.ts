import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { LoginUser } from "./auth.interface";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: LoginUser) => {
  const { email, password } = payload;

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );

  // first => check if the user exists => Done
  if (user.rowCount === 0) {
    throw new Error("Invalid Credentials!");
  }

  // Second => check the password => Done
  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Incorrect Password!");
  }

  // third => check the user status => Done
  if (!user.rows[0].is_active) {
    throw new Error("This User isn't Active yet!");
  }

  // lastly => generate jwt token => Done
  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };
  const accessToken = jwt.sign(jwtPayload, config.jwt_secret_key, {
    expiresIn: "1d",
  });
  delete user.rows[0].password;
  return { accessToken, user: user.rows[0] };
};

export const authService = {
  loginUserIntoDB,
};
