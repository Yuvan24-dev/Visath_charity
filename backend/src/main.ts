import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import type { Request, Response } from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { AppModule } from "./app.module";

let appPromise: Promise<NestExpressApplication> | undefined;

async function getApp(): Promise<NestExpressApplication> {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
    throw new Error("Missing required environment variables");
  }

  if (!appPromise) {
    appPromise = (async () => {
      const app = await NestFactory.create<NestExpressApplication>(AppModule);

      app.set("trust proxy", 1);
      app.setGlobalPrefix("api");
      app.use(
        helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }),
      );
      app.use(cookieParser());

      await app.init();
      return app;
    })();
  }

  return appPromise;
}

export default async function handler(
  req: Request,
  res: Response,
): Promise<void> {
  const app = await getApp();
  const expressApp = app.getHttpAdapter().getInstance();

  expressApp(req, res);
}

// Keep local development working with `npm run start`.
if (!process.env.VERCEL) {
  void (async () => {
    const app = await getApp();
    const port = process.env.PORT || 4000;

    await app.listen(port, "0.0.0.0");
    console.log(`API running on port ${port}`);
  })();
}
