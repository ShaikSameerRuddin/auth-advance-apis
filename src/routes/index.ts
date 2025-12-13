import { Express, Request, Response } from "express";
import { check } from "../controllers/check";
import { healthCheckUrl } from "../helpers/urls";

export const routes = (app: Express, express: any) => {
  const router = express.Router();

  app.get(healthCheckUrl, check);
};
