import {
  Controller,
  InternalServerErrorException,
  Module,
  Post,
  UseGuards,
} from "@nestjs/common";
import { v2 as cloudinary } from "cloudinary";
import { AuthGuard } from "../auth/auth.guard";

@Controller("admin/uploads")
@UseGuards(AuthGuard)
class UploadsController {
  @Post("sign")
  createUploadSignature() {
    const config = cloudinary.config();

    if (!config.api_key || !config.api_secret || !config.cloud_name) {
      throw new InternalServerErrorException("Cloudinary is not configured");
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = "charity";

    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      config.api_secret,
    );

    return {
      cloudName: config.cloud_name,
      apiKey: config.api_key,
      timestamp,
      folder,
      signature,
    };
  }
}

@Module({ controllers: [UploadsController] })
export class UploadsModule {}
