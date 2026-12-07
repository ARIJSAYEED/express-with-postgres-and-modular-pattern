import type { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = async (req: Request, res: Response, next: NextFunction) => {
  const { method, url } = req;

  const log = `Method : ${method} | URL : ${url} | Date : ${new Date().toISOString()}\n`;

  fs.appendFile("logger.txt", log, (err) => {
    console.log(err);
  });

  next();
};

export default logger;
