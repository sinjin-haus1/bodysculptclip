import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  Body,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ImagesService } from './images.service';
import { ImageType } from './dto/image.dto';

const storage = diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
  },
});

@Controller('images')
export class ImagesController {
  constructor(private imagesService: ImagesService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', { storage }))
  async uploadSingle(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }),
          new FileTypeValidator({ fileType: /(jpg|jpeg|png|webp|gif)/ }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Body('imageType') imageType: string,
    @Body('vendorId') vendorId?: string,
    @Body('transformationId') transformationId?: string,
  ) {
    const result = await this.imagesService.uploadToCloudinary(
      file,
      imageType as ImageType,
      transformationId,
    );
    if (vendorId) result.vendorId = vendorId;
    return result;
  }

  @Post('upload-before-after')
  @UseInterceptors(FilesInterceptor('files', 2, { storage }))
  async uploadBeforeAfter(
    @UploadedFiles(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }),
          new FileTypeValidator({ fileType: /(jpg|jpeg|png|webp|gif)/ }),
        ],
      }),
    )
    files: Express.Multer.File[],
    @Body('vendorId') vendorId?: string,
  ) {
    if (files.length < 2) {
      throw new Error('Both before and after images are required');
    }
    const [beforeFile, afterFile] = files;
    const result = await this.imagesService.uploadBeforeAfter(
      beforeFile,
      afterFile,
      vendorId,
    );
    return result;
  }
}
