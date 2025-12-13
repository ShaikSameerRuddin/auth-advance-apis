// external
import express from "express";
import helmet from "helmet";
import cors from "cors";
import mongoSanitize from "express-mongo-sanitize";
import cookieParser from "cookie-parser";

//internal
import { connectDB } from "./config";
import { corsOptions } from "./utils";
import { routes } from "./routes";

const PORT = process.env.PORT || "4000";

const app = express();

//Parses JSON request bodies.
app.use(express.json()); // add limit
//Parses form data (HTML form POST requests).
app.use(express.urlencoded({ extended: true })); // add limit
// Serves static files like images, uploads, docs, front-end build.
app.use(express.static("public"));

// is an Express.js configuration that tells your app it is running behind a proxy (like Nginx, AWS ALB, Cloudflare, Heroku).
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors(corsOptions.cors));
// app.use(mongoSanitize({
 
// }));
app.use(cookieParser());

routes(app, express)

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on the ${PORT}`);
    });
  } catch (error) {}
};

startServer();
