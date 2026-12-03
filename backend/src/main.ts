import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { AppModule } from "./app.module";

async function bootstrap() {
  for (const k of ["MONGODB_URI", "JWT_SECRET"]) {
    if (!process.env[k]) throw new Error(`Missing required env var: ${k}`);
  }
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.set("trust proxy", 1);
  app.setGlobalPrefix("api");
  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(cookieParser());
  await app.listen(process.env.PORT || 4000, "0.0.0.0");
  console.log(`API running on port ${process.env.PORT || 4000}`);
}
bootstrap();
