import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { MongooseModule } from "@nestjs/mongoose";
import { ThrottlerModule } from "@nestjs/throttler";
import { Controller, Get } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { SiteModule } from "./site/site.module";
import { UploadsModule } from "./uploads/uploads.module";

@Controller()
class HealthController {
  @Get("health") health() {
    return { ok: true };
  }
}

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: () => ({ uri: process.env.MONGODB_URI as string }),
    }),
    JwtModule.registerAsync({
      global: true,
      useFactory: () => ({
        secret: process.env.JWT_SECRET as string,
        signOptions: { expiresIn: "8h" },
      }),
    }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),
    AuthModule,
    SiteModule,
    UploadsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
