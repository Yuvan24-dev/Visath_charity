import {
  Body,
  Controller,
  Get,
  HttpCode,
  Injectable,
  Module,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectModel, MongooseModule } from "@nestjs/mongoose";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import bcrypt from "bcryptjs";
import type { Response } from "express";
import { Model } from "mongoose";
import { UserSchema } from "../schemas";
import { AuthGuard } from "./auth.guard";

const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

@Injectable()
class AuthService {
  constructor(
    @InjectModel("User") private users: Model<any>,
    private jwt: JwtService,
  ) {}
  async login(email: string, password: string) {
    const user = await this.users.findOne({
      email: String(email || "")
        .toLowerCase()
        .trim(),
      active: { $ne: false },
    });
    const ok = await bcrypt.compare(
      String(password || ""),
      user?.passwordHash || DUMMY_HASH,
    );
    if (!user || !ok)
      throw new UnauthorizedException("Invalid email or password");
    const token = this.jwt.sign({
      sub: String(user._id),
      email: user.email,
      name: user.name,
    });
    return { token, user: { email: user.email, name: user.name } };
  }
}

@Controller("auth")
class AuthController {
  constructor(private auth: AuthService) {}

  @Post("login")
  @HttpCode(200)
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  async login(
    @Body() body: { email: string; password: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token, user } = await this.auth.login(body?.email, body?.password);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 8 * 60 * 60 * 1000,
      path: "/",
    });
    return user;
  }

  @Post("logout")
  @HttpCode(200)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie("token", { path: "/" });
    return { ok: true };
  }

  @Get("me")
  @UseGuards(AuthGuard)
  me(@Req() req: any) {
    return { email: req.user.email, name: req.user.name };
  }
}

@Module({
  imports: [MongooseModule.forFeature([{ name: "User", schema: UserSchema }])],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard],
  exports: [AuthGuard],
})
export class AuthModule {}
