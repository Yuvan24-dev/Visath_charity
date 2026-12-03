import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Injectable,
  Module,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { InjectModel, MongooseModule } from "@nestjs/mongoose";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import { isValidObjectId, Model } from "mongoose";
import { AuthGuard } from "../auth/auth.guard";
import {
  GallerySchema,
  MessageSchema,
  NewsSchema,
  ProgramSchema,
  SettingSchema,
} from "../schemas";

@Injectable()
class SiteService {
  private models: Record<string, Model<any>>;
  constructor(
    @InjectModel("Program") programs: Model<any>,
    @InjectModel("News") news: Model<any>,
    @InjectModel("Gallery") gallery: Model<any>,
    @InjectModel("Message") public messages: Model<any>,
    @InjectModel("Setting") private settings: Model<any>,
  ) {
    this.models = { programs, news, gallery };
  }
  private model(type: string) {
    const m = this.models[type];
    if (!m) throw new NotFoundException("Unknown content type");
    return m;
  }
  private id(id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException();
    return id;
  }
  private async guard<T>(fn: () => Promise<T>) {
    try {
      return await fn();
    } catch (e: any) {
      if (e?.name === "ValidationError" || e?.name === "CastError")
        throw new BadRequestException(e.message);
      throw e;
    }
  }
  list(type: string, publishedOnly: boolean, limit?: number) {
    const q = this.model(type)
      .find(publishedOnly ? { published: true } : {})
      .sort(
        type === "programs" ? { order: 1, createdAt: -1 } : { createdAt: -1 },
      );
    return (limit ? q.limit(limit) : q).lean();
  }
  async one(type: string, id: string, publishedOnly: boolean) {
    const doc = await this.model(type)
      .findOne({
        _id: this.id(id),
        ...(publishedOnly ? { published: true } : {}),
      })
      .lean();
    if (!doc) throw new NotFoundException();
    return doc;
  }
  create(type: string, body: any) {
    return this.guard(() => this.model(type).create(body));
  }
  async update(type: string, id: string, body: any) {
    const doc = await this.guard(() =>
      this.model(type).findByIdAndUpdate(this.id(id), body, {
        new: true,
        runValidators: true,
      }),
    );
    if (!doc) throw new NotFoundException();
    return doc;
  }
  async remove(type: string, id: string) {
    await this.model(type).findByIdAndDelete(this.id(id));
    return { ok: true };
  }
  async getSettings() {
    const s = await this.settings.findOne({ key: "site" }).lean();
    return (s as any)?.data ?? {};
  }
  async saveSettings(data: any) {
    const s = await this.settings.findOneAndUpdate(
      { key: "site" },
      { data },
      { upsert: true, new: true },
    );
    return s.data;
  }
  async stats() {
    const [programs, news, gallery, messages] = await Promise.all([
      this.models.programs.countDocuments(),
      this.models.news.countDocuments(),
      this.models.gallery.countDocuments(),
      this.messages.countDocuments(),
    ]);
    return { programs, news, gallery, messages };
  }
}

@Controller("content/:type")
class PublicContentController {
  constructor(private s: SiteService) {}
  @Get() list(@Param("type") type: string, @Query("limit") limit?: string) {
    return this.s.list(
      type,
      true,
      limit ? Math.min(parseInt(limit, 10) || 0, 50) : undefined,
    );
  }
  @Get(":id") one(@Param("type") type: string, @Param("id") id: string) {
    return this.s.one(type, id, true);
  }
}

@Controller("settings")
class PublicSettingsController {
  constructor(private s: SiteService) {}
  @Get() get() {
    return this.s.getSettings();
  }
}

@Controller("messages")
class PublicMessagesController {
  constructor(private s: SiteService) {}
  @Post()
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  async send(@Body() b: any) {
    if (!b?.name?.trim() || !b?.message?.trim())
      throw new BadRequestException("Name and message are required");
    await this.s.messages.create({
      name: b.name,
      email: b.email,
      phone: b.phone,
      message: b.message,
    });
    return { ok: true };
  }
}

@UseGuards(AuthGuard)
@Controller("admin")
class AdminController {
  constructor(private s: SiteService) {}
  @Get("stats") stats() {
    return this.s.stats();
  }
  @Get("settings") settings() {
    return this.s.getSettings();
  }
  @Put("settings") saveSettings(@Body() b: any) {
    return this.s.saveSettings(b);
  }
  @Get("messages") messages() {
    return this.s.messages.find().sort({ createdAt: -1 }).lean();
  }
  @Delete("messages/:id") delMessage(@Param("id") id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException();
    return this.s.messages.findByIdAndDelete(id).then(() => ({ ok: true }));
  }
  @Get("content/:type") list(@Param("type") t: string) {
    return this.s.list(t, false);
  }
  @Post("content/:type") create(@Param("type") t: string, @Body() b: any) {
    return this.s.create(t, b);
  }
  @Put("content/:type/:id") update(
    @Param("type") t: string,
    @Param("id") id: string,
    @Body() b: any,
  ) {
    return this.s.update(t, id, b);
  }
  @Delete("content/:type/:id") remove(
    @Param("type") t: string,
    @Param("id") id: string,
  ) {
    return this.s.remove(t, id);
  }
}

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: "Program", schema: ProgramSchema },
      { name: "News", schema: NewsSchema },
      { name: "Gallery", schema: GallerySchema },
      { name: "Message", schema: MessageSchema },
      { name: "Setting", schema: SettingSchema },
    ]),
  ],
  controllers: [
    PublicContentController,
    PublicSettingsController,
    PublicMessagesController,
    AdminController,
  ],
  providers: [SiteService],
})
export class SiteModule {}
