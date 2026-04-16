import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ObjectId } from 'mongodb';
import { UploadedImageType, ImageType } from './dto/image.dto';

@Injectable()
export class ImagesService {
  private images: Map<string, any>;
  private cloudinaryConfigured = false;

  constructor(private configService: ConfigService) {
    this.images = new Map();
    const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');
    this.cloudinaryConfigured = !!(cloudName && apiKey && apiSecret);
  }

  private getCloudinaryConfig() {
    return {
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
    };
  }

  async uploadToCloudinary(
    file: Express.Multer.File,
    imageType: ImageType,
    transformationId?: string,
  ): Promise<UploadedImageType> {
    const _id = new ObjectId().toString();

    // Demo mode: return mock response when Cloudinary is not configured
    if (!this.cloudinaryConfigured) {
      const demoUrl = `https://picsum.photos/seed/${_id}/800/600`;
      const uploadedImage: UploadedImageType = {
        _id,
        url: demoUrl,
        publicId: `demo/${imageType.toLowerCase()}/${_id}`,
        transformationId,
        imageType,
        createdAt: new Date(),
      };
      this.images.set(_id, uploadedImage);
      return uploadedImage;
    }

    const cloudinary = await import('cloudinary');
    const config = this.getCloudinaryConfig();

    cloudinary.v2.config({
      cloud_name: config.cloud_name,
      api_key: config.api_key,
      api_secret: config.api_secret,
    });

    const folder = `bodysculptclip/${imageType.toLowerCase()}`;
    const result = await cloudinary.v2.uploader.upload(file.path, {
      folder,
      resource_type: 'image',
      transformation: transformationId ? [{ transformation: transformationId }] : [],
    });

    const uploadedImage: UploadedImageType = {
      _id,
      url: result.secure_url,
      publicId: result.public_id,
      transformationId,
      imageType,
      createdAt: new Date(),
    };

    this.images.set(_id, uploadedImage);
    return uploadedImage;
  }

  async uploadBeforeAfter(
    beforeFile: Express.Multer.File,
    afterFile: Express.Multer.File,
    vendorId?: string,
  ): Promise<{ beforeImage: UploadedImageType; afterImage: UploadedImageType }> {
    const [beforeImage, afterImage] = await Promise.all([
      this.uploadToCloudinary(beforeFile, ImageType.BEFORE),
      this.uploadToCloudinary(afterFile, ImageType.AFTER),
    ]);

    if (vendorId) {
      beforeImage.vendorId = vendorId;
      afterImage.vendorId = vendorId;
    }

    return { beforeImage, afterImage };
  }

  async findAll(): Promise<UploadedImageType[]> {
    return Array.from(this.images.values());
  }

  async findByVendor(vendorId: string): Promise<UploadedImageType[]> {
    return Array.from(this.images.values()).filter(
      (img) => img.vendorId === vendorId,
    );
  }
}
