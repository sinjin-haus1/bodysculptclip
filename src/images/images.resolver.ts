import { Resolver, Query, Args } from '@nestjs/graphql';
import { ImagesService } from './images.service';
import { UploadedImageType } from './dto/image.dto';

@Resolver(() => UploadedImageType)
export class ImagesResolver {
  constructor(private imagesService: ImagesService) {}

  @Query(() => [UploadedImageType])
  async images(): Promise<UploadedImageType[]> {
    return this.imagesService.findAll();
  }

  @Query(() => [UploadedImageType])
  async imagesByVendor(@Args('vendorId') vendorId: string): Promise<UploadedImageType[]> {
    return this.imagesService.findByVendor(vendorId);
  }
}
