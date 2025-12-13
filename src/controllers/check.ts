import { Request, Response, NextFunction } from "express";

export const check = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    console.log('check')
    res.status(200).json({
      message: "Hello, boss! We are working good",
    });
  } catch (error) {
    next(error);
  }
};
